import 'package:flutter/material.dart';
import '../ui.dart';

typedef Med = ({String name, String type, String img, String km, int price, bool low});

const List<Med> meds = [
  (name: 'Doliprane 1000 mg', type: 'Paracétamol', img: 'doliprane1000', km: '1.2 km', price: 250, low: false),
  (name: 'Doliprane 500 mg', type: 'Paracétamol', img: 'doliprane500', km: '0.8 km', price: 180, low: true),
  (name: 'Doliprane 2,5 mg/ml', type: 'Solution buvable', img: 'doliprane_sirop', km: '2.5 km', price: 320, low: false),
];

class RechercheScreen extends StatefulWidget {
  const RechercheScreen({super.key, required this.onBack});
  final VoidCallback onBack;
  @override
  State<RechercheScreen> createState() => _RechercheState();
}

class _RechercheState extends State<RechercheScreen> {
  final search = TextEditingController(text: 'Doliprane');

  @override
  void dispose() {
    search.dispose();
    super.dispose();
  }

  void set(String value) => setState(() => search.text = value);

  @override
  Widget build(BuildContext context) {
    final q = search.text.trim().toLowerCase();
    final results = meds.where((m) => '${m.name} ${m.type}'.toLowerCase().contains(q)).toList();
    return ListView(padding: const EdgeInsets.all(20), children: [
      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
        IconButton.outlined(onPressed: widget.onBack, icon: const Icon(Icons.chevron_left)),
        const Img('logo', width: 56, height: 40),
        IconButton.outlined(onPressed: () {}, icon: const Icon(Icons.tune)),
      ]),
      const SizedBox(height: 12),
      TextField(
        controller: search,
        onChanged: (_) => setState(() {}),
        decoration: InputDecoration(
          prefixIcon: const Icon(Icons.search),
          suffixIcon: IconButton(onPressed: () => set(''), icon: const Icon(Icons.close)),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(32)),
        ),
      ),
      const SizedBox(height: 14),
      const Title2(Icons.history, 'Recherches récentes', action: 'Tout voir'),
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(children: [
          for (final s in ['Doliprane', 'Amoxicilline', 'Paracétamol', 'Vitamine D'])
            Padding(
              padding: const EdgeInsets.only(right: 6),
              child: ActionChip(label: Text(s), backgroundColor: C.sage, side: BorderSide.none, onPressed: () => set(s)),
            ),
        ]),
      ),
      Box(color: C.sage, child: Text('Résultats pour : “${search.text}”   ${results.length} résultats', style: const TextStyle(fontWeight: FontWeight.w600))),
      for (final m in results) Padding(padding: const EdgeInsets.only(top: 8), child: _card(m)),
      if (results.isEmpty) const Padding(padding: EdgeInsets.all(24), child: Text('Aucun médicament trouvé. Essayez un autre nom.')),
      const SizedBox(height: 12),
      const Box(
        color: C.sage,
        child: ListTile(
          leading: CircleAvatar(backgroundColor: C.primary, child: Icon(Icons.verified_user, color: Colors.white)),
          title: Text('Médicaments vérifiés', style: TextStyle(fontWeight: FontWeight.w600)),
          subtitle: Text('Qualité et sécurité garanties'),
        ),
      ),
    ]);
  }

  Widget _card(Med m) => Box(
        child: Row(children: [
          Img(m.img, width: 68, height: 68),
          const SizedBox(width: 12),
          Expanded(
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(m.name, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w600)),
              Text('${m.type} · ${m.km}', style: const TextStyle(fontSize: 13, color: C.muted)),
              Text(m.low ? '▲ Stock faible' : '✓ Disponible', style: TextStyle(fontSize: 13, color: m.low ? C.low : C.ok)),
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Flexible(child: Text('à partir de ${m.price} DA', style: const TextStyle(fontSize: 13))),
                FilledButton.icon(style: primaryButton, onPressed: () {}, icon: const Icon(Icons.shopping_cart_outlined, size: 16), label: const Text('Réserver')),
              ]),
            ]),
          ),
        ]),
      );
}
