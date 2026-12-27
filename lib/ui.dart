import 'package:flutter/material.dart';

class C {
  static const primary = Color(0xFF456653);
  static const sage = Color(0xFFDCE8DF);
  static const text = Color(0xFF23312A);
  static const muted = Color(0xFF5F6B64);
  static const line = Color(0xFFD5CCC2);
  static const ok = Color(0xFF3F7D55);
  static const low = Color(0xFF9A6412);
}

class Box extends StatelessWidget {
  const Box({super.key, required this.child, this.color = Colors.white, this.padding = const EdgeInsets.all(12)});
  final Widget child;
  final Color color;
  final EdgeInsets padding;

  @override
  Widget build(BuildContext context) => Container(
        padding: padding,
        decoration: BoxDecoration(
          color: color,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: C.line),
          boxShadow: const [BoxShadow(color: Color(0x0F23312A), blurRadius: 12, offset: Offset(0, 2))],
        ),
        child: child,
      );
}

class Img extends StatelessWidget {
  const Img(this.name, {super.key, this.width, this.height});
  final String name;
  final double? width, height;

  @override
  Widget build(BuildContext context) => ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Image.asset('assets/images/$name.png',
            width: width,
            height: height,
            fit: BoxFit.cover,
            errorBuilder: (_, __, ___) => Container(
                width: width, height: height, color: C.sage, child: const Icon(Icons.image_outlined, color: C.primary))),
      );
}

class Title2 extends StatelessWidget {
  const Title2(this.icon, this.label, {super.key, this.action = 'Voir tout'});
  final IconData icon;
  final String label, action;

  @override
  Widget build(BuildContext context) => Row(children: [
        Icon(icon, size: 20, color: C.primary),
        const SizedBox(width: 6),
        Expanded(child: Text(label, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w600))),
        Text('$action  ›', style: const TextStyle(fontSize: 13, color: C.muted)),
      ]);
}

final primaryButton = FilledButton.styleFrom(backgroundColor: C.primary, visualDensity: VisualDensity.compact);
final softButton = FilledButton.styleFrom(
    backgroundColor: C.sage, foregroundColor: C.primary, visualDensity: VisualDensity.compact);
