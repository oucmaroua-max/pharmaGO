import 'package:flutter/material.dart';
import '../ui.dart';

class AccueilScreen extends StatelessWidget {
  const AccueilScreen({super.key, required this.onSearch});
  final VoidCallback onSearch;

  @override
  Widget build(BuildContext context) {
    const shortcuts = [
      (Icons.document_scanner_outlined, 'Scanner\nordonnance'),
      (Icons.location_on, 'Trouver\npharmacie'),
      (Icons.nightlight_outlined, 'Pharmacies\nde garde'),
      (Icons.badge_outlined, 'Ma Carte\nChifa'),
    ];
    return ListView(padding: const EdgeInsets.all(20), children: [
      Row(children: [
        const Img('logo', width: 60, height: 48),
        const SizedBox(width: 10),
        const Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text('PharmaGo', style: TextStyle(fontSize: 19, fontWeight: FontWeight.w700, color: C.primary)),
            Text('Votre santé, notre priorité', style: TextStyle(fontSize: 13, color: C.muted)),
          ]),
        ),
        IconButton.outlined(onPressed: () {}, icon: const Badge(smallSize: 8, child: Icon(Icons.notifications_none))),
      ]),
      const Align(
        alignment: Alignment.centerLeft,
        child: Chip(
          avatar: Icon(Icons.location_on, size: 18, color: C.primary),
          label: Text('Alger Centre ⌄'),
          backgroundColor: C.sage,
          side: BorderSide.none,
          shape: StadiumBorder(),
        ),
      ),
      const SizedBox(height: 8),
      TextField(
        readOnly: true,
        onTap: onSearch,
        decoration: InputDecoration(
          hintText: 'Rechercher un médicament...',
          prefixIcon: const Icon(Icons.search),
          suffixIcon: IconButton.filled(onPressed: () {}, icon: const Icon(Icons.qr_code_scanner)),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(32)),
        ),
      ),
      const SizedBox(height: 16),
      Box(
        color: C.sage,
        padding: EdgeInsets.zero,
        child: IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Expanded(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  const Text('Votre santé\nnotre priorité', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 8),
                  const Text('Une pharmacie plus proche de vous', style: TextStyle(fontSize: 13)),
                  const SizedBox(height: 10),
                  FilledButton(style: primaryButton, onPressed: onSearch, child: const Text('Découvrir →')),
                ]),
              ),
            ),
            const Expanded(child: Img('banniere')),
          ]),
        ),
      ),
      const SizedBox(height: 16),
      Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        for (final (icon, label) in shortcuts)
          Expanded(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 2),
              child: Box(
                padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 2),
                child: Column(children: [
                  CircleAvatar(radius: 16, backgroundColor: C.sage, child: Icon(icon, size: 18, color: C.primary)),
                  const SizedBox(height: 4),
                  Text(label, textAlign: TextAlign.center, style: const TextStyle(fontSize: 11)),
                ]),
              ),
            ),
          ),
      ]),
      const SizedBox(height: 16),
      Box(
        color: C.sage,
        child: Column(children: [
          const Title2(Icons.schedule, 'Réservations en cours'),
          const SizedBox(height: 8),
          Box(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('Pharmacie El Amel', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w600)),
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                const Text('✓ En préparation', style: TextStyle(color: C.primary, fontWeight: FontWeight.w600)),
                FilledButton.icon(style: softButton, onPressed: () {}, icon: const Icon(Icons.qr_code, size: 16), label: const Text('Voir le QR')),
              ]),
              const Divider(),
              const Text("Retrait prévu : Aujourd'hui à 19:30", style: TextStyle(fontSize: 13, color: C.muted)),
            ]),
          ),
        ]),
      ),
      const SizedBox(height: 16),
      const Title2(Icons.location_on, 'Pharmacies à proximité'),
      const SizedBox(height: 8),
      Box(
        child: Row(children: [
          const Img('pharmacie', width: 72, height: 72),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              const Text('Pharmacie El Amel', style: TextStyle(fontSize: 17, fontWeight: FontWeight.w600)),
              const Text('★ 4.8 (320 avis)', style: TextStyle(fontSize: 13, color: C.low)),
              const Text('1.2 km · Ouverte', style: TextStyle(fontSize: 13, color: C.ok)),
              Align(
                alignment: Alignment.centerRight,
                child: FilledButton.icon(style: softButton, onPressed: () {}, icon: const Icon(Icons.near_me_outlined, size: 16), label: const Text('Itinéraire')),
              ),
            ]),
          ),
        ]),
      ),
    ]);
  }
}
