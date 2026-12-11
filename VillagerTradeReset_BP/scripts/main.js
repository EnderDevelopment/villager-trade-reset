import { world, system } from "@minecraft/server";
import { ActionFormData, MessageFormResponse } from "@minecraft/server-ui";

const VILLAGER_TYPES = [
  "minecraft:villager",
  "minecraft:villager_v2"
];

// Replaces the villager with a fresh one of the same type at the same place.
// A brand-new villager has no trades locked in, so all trades are reset.
function resetVillager(oldVillager) {
  const dimension = oldVillager.dimension;
  const location = oldVillager.location;
  const rotation = oldVillager.rotation;
  const typeId = oldVillager.typeId;
  const wasBaby = oldVillager.matches({ families: ["baby"] });

  oldVillager.remove();
  const fresh = dimension.spawnEntity(typeId, location);
  fresh.setRotation(rotation);
  if (!wasBaby) {
    try {
      fresh.runCommand("event @s minecraft:entity_spawned");
    } catch {
      // Not every villager variant has this event; ignore if missing.
    }
  }
  return fresh;
}

function nearbyVillagers(player, maxDistance) {
  return player.dimension
    .getEntities({ location: player.location, maxDistance: maxDistance })
    .filter((e) => VILLAGER_TYPES.includes(e.typeId))
    .sort(
      (a, b) =>
        a.location.distanceTo(player.location) -
        b.location.distanceTo(player.location)
    );
}

function villagerLabel(villager, index) {
  const name = villager.nameTag || "Villager";
  return `#${index + 1} ${name}`;
}

// Custom GUI menu: lists villagers nearby and resets the picked one.
function openResetMenu(player) {
  const villagers = nearbyVillagers(player, 16);
  if (villagers.length === 0) {
    player.sendMessage("No villager found within 16 blocks.");
    return;
  }

  const menu = new ActionFormData()
    .title("Reset Villager Trades")
    .body("Pick a villager to reset all its trades:");
  villagers.forEach((v, i) => {
    menu.button(villagerLabel(v, i));
  });

  menu.show(player).then((response) => {
    if (response.canceled || response.selection === undefined) return;
    const villager = villagers[response.selection];
    if (!villager || !villager.isValid()) {
      player.sendMessage("That villager is gone.");
      return;
    }
    system.run(() => {
      resetVillager(villager);
      player.onScreenDisplay.setActionBar("Villager trades reset.");
      player.sendMessage(
        "All trades of " + (villager.nameTag || "the villager") + " have been reset."
      );
    });
  }).catch(() => {});
}

// Sneak + use an emerald opens the reset GUI (no villager needed in hand).
world.afterEvents.playerInteractWithEntity.subscribe((event) => {
  const player = event.player;
  const target = event.target;
  if (!player || !target || !VILLAGER_TYPES.includes(target.typeId)) return;
  if (!player.isSneaking) return;

  const equippable = player.getComponent("minecraft:equippable");
  const held = equippable?.getEquipment("Mainhand");
  if (!held || held.typeId !== "minecraft:emerald") return;

  system.run(() => {
    openResetMenu(player);
  });
});

// /scriptevent resettrades:gui opens the reset GUI for the player who runs it.
world.afterEvents.scriptEventReceive.subscribe((event) => {
  if (event.id !== "resettrades:gui") return;
  const player = event.sourceEntity;
  if (!player || !player.isValid) return;
  system.run(() => openResetMenu(player));
});
