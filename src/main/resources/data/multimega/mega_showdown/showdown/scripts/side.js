{
  /* MultiMega - Copyright (c) 2026 FishyuMC - MIT License */
  /* Cho phep chon Mega cho nhieu Pokemon trong cung 1 luot (dau doi/dau ba). */
  chooseMove(moveText, targetLoc, event) {
    const original = Object.getPrototypeOf(this).chooseMove;
    if (event === 'mega' && this.choice && this.choice.mega) {
      this.choice.mega = false;
      const result = original.call(this, moveText, targetLoc, event);
      this.choice.mega = true;
      return result;
    }
    return original.call(this, moveText, targetLoc, event);
  }
}
