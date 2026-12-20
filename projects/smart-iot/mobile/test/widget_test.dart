import 'package:flutter_test/flutter_test.dart';
import 'package:virtual_devices/main.dart';
import 'package:flutter/material.dart';

void main() {
  testWidgets('Yerel cihaz giriş ekranı', (tester) async {
    await tester.pumpWidget(const App());
    expect(find.text('Oturum aç'), findsOneWidget);
    expect(
      tester.widgetList<TextField>(find.byType(TextField)).last.obscureText,
      isTrue,
    );
    expect(find.byType(SwitchListTile), findsNothing);
  });
}
