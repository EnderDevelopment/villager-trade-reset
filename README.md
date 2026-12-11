# Villager Trade Reset

A Minecraft Bedrock Edition behavior pack (add-on) that lets you reset all villager trades in your world. Minecraft Bedrock add-ons cannot add a custom button to the vanilla villager trade screen, so this add-on provides two equivalent triggers instead: sneaking with an emerald in hand and interacting with a villager opens a reset menu, or running a `/scriptevent` command opens the same menu for the player who runs it. The menu lists all villagers within 16 blocks; picking one replaces it with a fresh villager of the same type at the same location and rotation, which resets all of its trades.

## Install

1. Download the add-on as a `.mcaddon` file (or pack the behavior pack folder into one).
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import it automatically.
3. Create or edit a world, go to the Behavior Packs section, and activate "Villager Trade Reset" for the world.
4. The script API must be enabled (it is by default for packs using it). No experimental toggles are required.

## Use

1. Load into the world with the behavior pack active.
2. To open the reset menu: hold an emerald in your main hand, sneak, and interact (right-click / long-press) with any villager. A menu titled "Reset Villager Trades" appears, listing villagers within 16 blocks with a number and their name tag.
3. Pick a villager in the menu. Its trades are reset and you get a confirmation message and an on-screen action bar notification.
4. Alternatively, run `/scriptevent resettrades:gui` to open the same reset menu for yourself. If no villager is nearby, you get a "No villager found within 16 blocks." message.
5. Note: the reset replaces the villager with a fresh one of the same type at the same position and rotation. Name tags, profession level details and inventory contents of the original villager are not carried over.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/47d8dfaf-e68c-4013-bcfc-16cb61b769ab?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=47d8dfaf-e68c-4013-bcfc-16cb61b769ab
