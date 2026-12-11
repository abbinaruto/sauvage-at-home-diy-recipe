# Sauvage at Home: One DIY Recipe

[![make.fun · u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/abbinaruto/sauvage-at-home-diy-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/abbinaruto/sauvage-at-home-diy-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

One short DIY recipe recreating the Dior Sauvage scent at home, written as plain text to `/output/entry.txt` by `main.ts` (Node 22, no dependencies, no network). Bergamot on top, Sichuan pepper, lavender and star anise in the heart, ambroxan and vanilla at the base — every material in drops, a 4-week maceration, dilution to a 15% eau de toilette, and the safety notes a home blender needs. The program self-checks the gate (1–1000 characters) before writing.

## The recipe

> Sauvage at Home: DIY Eau de Toilette, 100 ml at 15%.
> Top: bergamot 80 drops. Heart: lavender 50, Sichuan pepper 20, star anise 16. Base: ambroxan 10, vanilla absolute 24. The 200 drops make about 10 ml of concentrate.
> Combine the drops in dark glass; macerate 4 weeks, shaking weekly, so the peppered-lavender heart settles onto the ambroxan-vanilla base and the fresh-spicy opening softens into the warm base.
> Dilute 15 ml concentrate with 85 ml perfumer's alcohol; rest 1 week, chill-filter, bottle, then mature 2 more weeks. Spray on clothes or pulse points.
> Safety: bergapten-free bergamot only; patch-test the inner arm for 24 h; alcohol is flammable, keep from flame and mix with ventilation; store cool, dark and upright, away from children.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```
