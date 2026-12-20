import 'dart:io';
import 'dart:convert';

import 'package:flutter/material.dart';

void main() => runApp(const App());

class App extends StatelessWidget {
  const App({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
    debugShowCheckedModeBanner: false,
    title: 'Smart IoT',
    theme: ThemeData(
      brightness: Brightness.dark,
      colorSchemeSeed: Colors.lightBlue,
    ),
    home: const Console(),
  );
}

class Console extends StatefulWidget {
  const Console({super.key});
  @override
  State<Console> createState() => _ConsoleState();
}

class _ConsoleState extends State<Console> {
  final user = TextEditingController(), password = TextEditingController();
  final client = HttpClient()..connectionTimeout = const Duration(seconds: 5);
  String token = '', error = '';
  bool busy = false;
  List devices = [];
  Future<dynamic> call(String method, String path, [Object? data]) async {
    final req = await client.openUrl(
      method,
      Uri.parse('http://127.0.0.1:5197$path'),
    );
    if (token.isNotEmpty)
      req.headers.set(HttpHeaders.authorizationHeader, 'Bearer $token');
    if (data != null) {
      req.headers.contentType = ContentType.json;
      req.add(utf8.encode(jsonEncode(data)));
    }
    final res = await req.close().timeout(const Duration(seconds: 8));
    final body = await res.transform(utf8.decoder).join();
    if (res.statusCode == 401) {
      token = '';
      devices = [];
      throw const FormatException();
    }
    if (res.statusCode != 200) throw const HttpException('İstek reddedildi');
    return jsonDecode(body);
  }

  Future<void> refresh([Map? device]) async {
    if (busy) return;
    setState(() {
      busy = true;
      error = '';
    });
    try {
      if (token.isEmpty) {
        final auth = await call('POST', '/auth/login', {
          'name': user.text,
          'password': password.text,
        });
        token = auth['token'];
        password.clear();
      }
      if (device != null)
        await call('PUT', '/devices/${device["id"]}', {
          'label': device['label'],
          'on': !device['on'],
        });
      devices = await call('GET', '/devices');
    } on FormatException {
      error = 'Oturum geçersiz. Bilgileri kontrol edin.';
    } catch (_) {
      error = 'Yerel API bağlantısını kontrol edin.';
    } finally {
      if (mounted)
        setState(() {
          busy = false;
        });
    }
  }

  @override
  void dispose() {
    user.dispose();
    password.dispose();
    client.close(force: true);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text('Smart IoT'),
      actions: [
        if (token.isNotEmpty)
          TextButton(
            onPressed: busy
                ? null
                : () => setState(() {
                    devices = [];
                    token = '';
                  }),
            child: const Text('Çıkış'),
          ),
      ],
    ),
    body: Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 640),
        child: ListView(
          padding: const EdgeInsets.all(28),
          children: [
            const Text('Sanal cihazlar', style: TextStyle(fontSize: 32)),
            const SizedBox(height: 24),
            if (token.isEmpty) ...[
              TextField(
                controller: user,
                decoration: const InputDecoration(labelText: 'Kullanıcı'),
              ),
              TextField(
                controller: password,
                obscureText: true,
                decoration: const InputDecoration(labelText: 'Parola'),
              ),
            ] else ...[
              if (devices.isEmpty) const Text('Web panelinden cihaz ekleyin.'),
              for (final d in devices)
                SwitchListTile(
                  title: Text(d['label']),
                  subtitle: Text('${d["temperature"]} °C · %${d["humidity"]}'),
                  value: d['on'],
                  onChanged: busy ? null : (_) => refresh(d),
                ),
            ],
            const SizedBox(height: 16),
            FilledButton(
              onPressed: busy ? null : () => refresh(),
              child: Text(token.isEmpty ? 'Oturum aç' : 'Yenile'),
            ),
            if (busy) const LinearProgressIndicator(),
            Text(error),
          ],
        ),
      ),
    ),
  );
}
