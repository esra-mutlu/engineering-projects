
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report


# CSV dosyasının yolu
dosya_yolu = 'StressLevelDataset.csv'

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Öğrenci sayısını hesapla
number_of_students = len(df)

print("Öğrenci Sayısı:", number_of_students)

# Görselleştirme
plt.figure(figsize=(6, 4))
sns.barplot(x=["Total Students"], y=[number_of_students], palette="viridis", hue=["Total Students"])
plt.title("Toplam \u00d6\u011frenci Say\u0131s\u0131")
plt.ylabel("Sayi")
plt.show()


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Ortalama kaygı düzeyini hesapla
average_anxiety_level = df['anxiety_level'].mean()

# Görselleştirme
plt.figure(figsize=(8, 5))
sns.histplot(df['anxiety_level'], kde=True, color='blue')
plt.title("Kayg\u0131 D\u00fczeyi Da\u011f\u0131l\u0131m\u0131")
plt.xlabel("Kayg\u0131 D\u00fczeyi")
plt.ylabel("Frekans")
plt.show()


print("Öğrencilerin Ortalama Kaygı Düzeyi:", average_anxiety_level)


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Geçmişte akıl sağlığı sorunları yaşadığını bildiren öğrenci sayısını hesapla
mental_health_issues_count = df[df['mental_health_history'] > 0].shape[0]

print("Geçmişte akıl sağlığı sorunları yaşadığını bildiren öğrenci sayısı:", mental_health_issues_count)

# Görselleştirme: Akıl Sağlığı Geçmişi
plt.figure(figsize=(6, 4))
sns.countplot(x="mental_health_history", data=df, hue="mental_health_history", palette="Set2", legend=False)
plt.title("Akıl Sağlığı Geçmişi Olan Öğrenciler")
plt.xlabel("Akıl Sağlığı Geçmişi")
plt.ylabel("Öğrenci Sayısı")
plt.show()


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Özgüven düzeylerinin ortalamasını hesapla
average_self_esteem = df['self_esteem'].mean()

# Özgüven düzeyi ortalamanın altında olan öğrenci sayısını hesapla
below_average_self_esteem_count = df[df['self_esteem'] < average_self_esteem].shape[0]

print("Özgüven düzeyi ortalamanın altında olan öğrenci sayısı:", below_average_self_esteem_count)

# Görselleştirme: Özgüven Düzeyi Dağılımı
plt.figure(figsize=(8, 5))
sns.histplot(df['self_esteem'], kde=True, color='green')
plt.title("Özgüven Düzeyi Dağılımı")
plt.xlabel("Özgüven Düzeyi")
plt.ylabel("Frekans")
plt.show()


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Depresyon yaşadığını bildiren öğrenci sayısını hesapla
depression_count = df[df['depression'] == 1].shape[0]

# Toplam öğrenci sayısını hesapla
total_students = df.shape[0]

# Depresyon yaşadığını bildiren öğrencilerin yüzdesini hesapla
depression_percentage = (depression_count / total_students) * 100

print("Depresyon yaşadığını bildiren öğrencilerin yüzdesi: {:.2f}%".format(depression_percentage))

# Görselleştirme: Depresyon Yüzdesi
plt.figure(figsize=(6, 4))
sns.barplot(x=["Depresyon Yaşayanlar"], y=[depression_percentage], hue=["Depresyon Yaşayanlar"], palette="coolwarm", legend=False)
plt.title("Depresyon Yaşadığını Bildiren Öğrencilerin Yüzdesi")
plt.ylabel("Yüzde (%)")
plt.show()

import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Sıklıkla baş ağrısı yaşayan öğrencilerin sayısını hesapla
# Örneğin, baş ağrısı puanı 5 veya daha yüksek olan öğrenciler sıklıkla baş ağrısı yaşıyor olarak kabul edilsin
headache_threshold = 5
frequent_headaches_count = df[df['headache'] >= headache_threshold].shape[0]

print("Sıklıkla baş ağrısı yaşayan öğrenci sayısı:", frequent_headaches_count)

# Görselleştirme: Baş Ağrısı Dağılımı
plt.figure(figsize=(8, 5))
sns.histplot(df['headache'], kde=True, color='red')
plt.title("Baş Ağrısı Yaşayan Öğrenciler")
plt.xlabel("Baş Ağrısı Puanı")
plt.ylabel("Frekans")
plt.show()


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Ortalama kan basıncı değerini hesapla
average_blood_pressure = df['blood_pressure'].mean()

print("Öğrenciler arasında ortalama kan basıncı değeri:", average_blood_pressure)

# Görselleştirme: Kan Basıncı Dağılımı
plt.figure(figsize=(8, 5))
sns.histplot(df['blood_pressure'], kde=True, color='purple')
plt.title("Kan Basıncı Dağılımı")
plt.xlabel("Kan Basıncı")
plt.ylabel("Frekans")
plt.show()


import pandas as pd

# CSV dosyasını oku
df = pd.read_csv(dosya_yolu)

# Uyku kalitesini kötü olarak değerlendiren öğrencilerin sayısını hesapla
# Örneğin, uyku kalitesi puanı 3 veya daha düşük olan öğrenciler uyku kalitesini kötü olarak değerlendiriyor
sleep_quality_threshold = 3
poor_sleep_quality_count = df[df['sleep_quality'] <= sleep_quality_threshold].shape[0]

print("Uyku kalitesini kötü olarak değerlendiren öğrenci sayısı:", poor_sleep_quality_count)

# Görselleştirme: Uyku Kalitesi
plt.figure(figsize=(8, 5))
sns.countplot(x="sleep_quality", data=df[df['sleep_quality'] <= sleep_quality_threshold], palette="Blues", hue="sleep_quality")
plt.title("Uyku Kalitesini Kötü Olarak Değerlendiren Öğrenciler")
plt.xlabel("Uyku Kalitesi")
plt.ylabel("Öğrenci Sayısı")
plt.show()


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Yüksek gürültü seviyesine sahip koşullarda yaşayan öğrenci sayısını bul
yüksek_gürültü_koşulları = veriler[veriler['noise_level'] >= 7]
sayı_yüksek_gürültü = yüksek_gürültü_koşulları.shape[0]

print("Yüksek gürültü seviyesine sahip koşullarda yaşayan öğrenci sayısı:", sayı_yüksek_gürültü)

# Görselleştirme: Yüksek Gürültü Seviyesinde Yaşayan Öğrenciler
plt.figure(figsize=(6, 4))
sns.countplot(x="noise_level", data=df[df['noise_level'] >= 7], palette="coolwarm", hue="noise_level")
plt.title("Yüksek Gürültü Seviyesinde Yaşayan Öğrenciler")
plt.xlabel("Gürültü Seviyesi")
plt.ylabel("Öğrenci Sayısı")
plt.show()


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Kendilerini güvende hissetmeyen öğrenci sayısını bul
güvende_hissetmeyenler = veriler[veriler['safety'] <= 5]
sayı_güvende_hissetmeyenler = güvende_hissetmeyenler.shape[0]

# Tüm öğrenci sayısını bul
toplam_öğrenci_sayısı = veriler.shape[0]

# Yüzdeyi hesapla
yüzde_güvende_hissetmeyenler = (sayı_güvende_hissetmeyenler / toplam_öğrenci_sayısı) * 100

print("Öğrencilerin yüzde {:.2f}'si yaşam koşullarında kendilerini güvende hissetmiyor.".format(yüzde_güvende_hissetmeyenler))

# Görselleştirme: Güvende Hissetmeyenler
plt.figure(figsize=(6, 4))
sns.barplot(x=["Güvende Hissetmeyenler"], y=[yüzde_güvende_hissetmeyenler], hue=["Güvende Hissetmeyenler"], palette="magma", legend=False)
plt.title("Yaşam Koşullarında Kendini Güvende Hissetmeyen Öğrenciler")
plt.ylabel("Yüzde (%)")
plt.show()

import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Temel ihtiyaçları karşılanmayan öğrenci sayısını bul
temel_ihtiyaç_karşılanmayanlar = veriler[veriler['basic_needs'] <= 5]
sayı_temel_ihtiyaç_karşılanmayanlar = temel_ihtiyaç_karşılanmayanlar.shape[0]

print("Toplam {} öğrenci temel ihtiyaçlarının karşılanmadığını bildirmiştir.".format(sayı_temel_ihtiyaç_karşılanmayanlar))

# Görselleştirme: Temel İhtiyaçları Karşılanmayan Öğrenciler
plt.figure(figsize=(6, 4))
sns.countplot(x="basic_needs", data=df[df['basic_needs'] <= 5], palette="YlGnBu", hue="basic_needs")
plt.title("Temel İhtiyaçlarını Karşılamayan Öğrenciler")
plt.xlabel("Temel İhtiyaç Puanı")
plt.ylabel("Öğrenci Sayısı")
plt.show()


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Akademik performansı ortalamanın altında olan öğrencileri filtrele
düşük_performanslılar = veriler[veriler['academic_performance'] < 5]
sayı_düşük_performanslılar = düşük_performanslılar.shape[0]

print("Toplam {} öğrenci akademik performansını ortalamanın altında değerlendirmektedir.".format(sayı_düşük_performanslılar))

# Görselleştirme: Akademik Performansı Düşük Öğrenciler
plt.figure(figsize=(6, 4))
sns.countplot(x="academic_performance", data=df[df['academic_performance'] < 5], palette="RdPu", hue="academic_performance")
plt.title("Akademik Performansı Düşük Öğrenciler")
plt.xlabel("Akademik Performans")
plt.ylabel("Öğrenci Sayısı")
plt.show()

import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Ortalama çalışma yükünü hesapla
ortalama_calisma_yuku = veriler['study_load'].mean()

print("Öğrencilerin bildirdiği ortalama çalışma yükü: {:.2f}".format(ortalama_calisma_yuku))

# Görselleştirme: Çalışma Yükü
plt.figure(figsize=(8, 5))
sns.histplot(df['study_load'], kde=True, color='orange')
plt.title("Çalışma Yükü Dağılımı")
plt.xlabel("Çalışma Yükü")
plt.ylabel("Frekans")
plt.show()


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Gelecekteki kariyerleriyle ilgili endişeleri olan öğrenci sayısını bul
endise_var_sayisi = veriler['future_career_concerns'].sum()

print("Gelecekteki kariyerleriyle ilgili endişeleri olan öğrenci sayısı:", endise_var_sayisi)


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Güçlü bir sosyal desteğe sahip olduğunu düşünen öğrenci sayısını bul
sosyal_destek_sayisi = (veriler['social_support'] == 1).sum()

print("Güçlü bir sosyal desteğe sahip olduğunu düşünen öğrenci sayısı:", sosyal_destek_sayisi)


import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Zorbalığa maruz kalan öğrenci sayısını bul
zorbalik_sayisi = (veriler['bullying'] == 1).sum()

# Toplam öğrenci sayısını bul
toplam_ogrenci_sayisi = len(veriler)

# Yüzdeyi hesapla
yuzde_zorbalik = (zorbalik_sayisi / toplam_ogrenci_sayisi) * 100

print("Öğrencilerin yüzde", yuzde_zorbalik, "si zorbalığa maruz kaldı.")

# Görselleştirme: Zorbalık Maruz Kalanlar
plt.figure(figsize=(6, 4))
sns.barplot(x=["Zorbalık Maruz Kalanlar"], y=[yuzde_zorbalik], hue=["Zorbalık Maruz Kalanlar"], palette="coolwarm", legend=False)
plt.title("Zorbalık Maruz Kalan Öğrencilerin Yüzdesi")
plt.ylabel("Yüzde (%)")
plt.show()

import pandas as pd

# Verileri CSV dosyasından oku
veriler = pd.read_csv(dosya_yolu)

# Ders dışı etkinliklere katılan öğrenci sayısını bul
etkinlik_katilim_sayisi = (veriler['extracurricular_activities'] == 1).sum()

print("Ders dışı etkinliklere toplam", etkinlik_katilim_sayisi, "öğrenci katılıyor.")

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report

# Veriyi yükle
data = pd.read_csv('StressLevelDataset.csv')

# Veriyi ve etiketleri ayır
X = data.drop('stress_level', axis=1)  # Özellikler
y = data['stress_level']  # Hedef değişken

# Veriyi eğitim ve test setlerine ayır
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Karar Ağacı Modeli
decision_tree = DecisionTreeClassifier()
decision_tree.fit(X_train, y_train)
y_pred_tree = decision_tree.predict(X_test)
tree_accuracy = accuracy_score(y_test, y_pred_tree)
print("Karar Ağacı Doğruluğu: ", tree_accuracy)
print("Karar Ağacı Raporu:\n", classification_report(y_test, y_pred_tree))

# Rassal Orman Modeli
random_forest = RandomForestClassifier()
random_forest.fit(X_train, y_train)
y_pred_forest = random_forest.predict(X_test)
forest_accuracy = accuracy_score(y_test, y_pred_forest)
print("Rassal Orman Doğruluğu: ", forest_accuracy)
print("Rassal Orman Raporu:\n", classification_report(y_test, y_pred_forest))

# Modellerin performansını karşılaştır
print(f"Karar Ağacı Doğruluğu: {tree_accuracy}")
print(f"Rassal Orman Doğruluğu: {forest_accuracy}")























