/* MultiMega - Copyright (c) 2026 FishyuMC - MIT License */
package com.multimega.mixin;

import com.cobblemon.mod.common.battles.ShowdownMoveset;
import com.multimega.MegaIgnoringList;
import org.spongepowered.asm.mixin.Final;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Mutable;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

import java.util.List;

@Mixin(value = ShowdownMoveset.class, remap = false)
public abstract class ShowdownMovesetMixin {
    @Shadow @Final @Mutable
    private List<ShowdownMoveset.Gimmick> pendingGimmickUsedThisTurn;

    @Inject(method = "getPendingGimmickUsedThisTurn", at = @At("HEAD"))
    private void multimega$ignoreMega(CallbackInfoReturnable<List<ShowdownMoveset.Gimmick>> cir) {
        if (!(this.pendingGimmickUsedThisTurn instanceof MegaIgnoringList)) {
            this.pendingGimmickUsedThisTurn = new MegaIgnoringList(this.pendingGimmickUsedThisTurn);
        }
    }
}
