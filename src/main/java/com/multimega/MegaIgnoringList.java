package com.multimega;

import com.cobblemon.mod.common.battles.ShowdownMoveset;

import java.util.ArrayList;
import java.util.Collection;

/*
 * MultiMega - Copyright (c) 2026 FishyuMC - MIT License
 */
/**
 * List of gimmicks "already chosen this turn" that never records Mega Evolution,
 * so the Mega button stays available for every Pokemon in doubles/triples.
 */
public class MegaIgnoringList extends ArrayList<ShowdownMoveset.Gimmick> {
    public MegaIgnoringList(Collection<ShowdownMoveset.Gimmick> initial) {
        for (ShowdownMoveset.Gimmick g : initial) add(g);
    }

    @Override
    public boolean add(ShowdownMoveset.Gimmick gimmick) {
        if (gimmick == ShowdownMoveset.Gimmick.MEGA_EVOLUTION) return false;
        return super.add(gimmick);
    }

    @Override
    public void add(int index, ShowdownMoveset.Gimmick gimmick) {
        if (gimmick == ShowdownMoveset.Gimmick.MEGA_EVOLUTION) return;
        super.add(index, gimmick);
    }

    @Override
    public boolean addAll(Collection<? extends ShowdownMoveset.Gimmick> c) {
        boolean changed = false;
        for (ShowdownMoveset.Gimmick g : c) changed |= add(g);
        return changed;
    }
}
