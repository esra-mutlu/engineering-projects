# CubGame · 2D Game

C++ · OpenGL · GLUT

[English demo & details](https://esramutlu.netlify.app/en/game/) · [Türkçe](https://esramutlu.netlify.app/tr/game/)

A two-dimensional game with progressively harder levels.

## My contribution

I contributed to an object-oriented game using abstract classes, inheritance and polymorphism. Player and Enemy derive from the abstract Cube class. The player starts with five lives. The game includes collision detection, lives and scoring.

Build [main.cpp](main.cpp) with a C++11 or newer compiler, OpenGL and GLUT. Set your include path to the directory containing glut.h. On Linux with freeglut installed, try `g++ -std=c++11 -I/usr/include/GL main.cpp -lglut -lGL -lGLU -o cubgame`. Use W, A, S and D to move. The browser demo is a separate adaptation.

## CubGame · 2D Oyun

Seviye ilerledikçe zorlaşan iki boyutlu oyun.

Soyut sınıflar, kalıtım ve polimorfizm kullanan bir oyun geliştirdim. Player ve Enemy sınıfları soyut Cube sınıfından türetiliyor. Oyuncu beş canla başlıyor. Oyunda çarpışma algılama, can ve puan sistemleri bulunuyor.

[← Projects](../../README.md)
