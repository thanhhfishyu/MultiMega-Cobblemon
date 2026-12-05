{
  /* MultiMega - Copyright (c) 2026 FishyuMC - MIT License */
  /* So Mega toi da moi ben trong 1 tran. 6 = khong gioi han. Chi dung comment kieu nay. */
  multiMegaLimit: 6,

  runMegaEvo(pokemon) {
    const original = Object.getPrototypeOf(this).runMegaEvo;
    const side = pokemon.side;
    const isMega = !!pokemon.canMegaEvo;
    const saved = side.pokemon.map(p => p.canMegaEvo);

    const result = original.call(this, pokemon);
    if (!result || !isMega) return result;

    side.multiMegaCount = (side.multiMegaCount || 0) + 1;
    const limit = this.multiMegaLimit || 6;
    if (side.multiMegaCount < limit) {
      side.hasMegaEvolved = false;
      side.pokemon.forEach((p, i) => {
        if (p !== pokemon) p.canMegaEvo = saved[i];
      });
    }
    return result;
  }
}
