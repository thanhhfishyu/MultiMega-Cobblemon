<p align="center"><img src="screenshots/banner.png" alt="MultiMega" width="100%"></p>

<p align="center">
  <b>English</b> · <a href="#tiếng-việt">Tiếng Việt</a>
</p>

Now available on CurseForge! https://www.curseforge.com/minecraft/mc-mods/multimega-cobblemon

# MultiMega

An addon for **Cobblemon** + **Mega Showdown** that removes the "one Mega Evolution per battle" rule.
Every Pokémon holding its Mega Stone can Mega Evolve once per battle, and in doubles several of them
can Mega Evolve **in the same turn**.

Made for and tested in the **Cobbleverse** modpack.

## Features

- Mega Evolve more than one Pokémon in a single battle (each Pokémon still only once).
- In doubles, pick Mega for both of your Pokémon on the same turn; the Mega button stays available.
- Works for players and for NPC trainers / Gym Leaders whose AI chooses to Mega Evolve.
- Adjustable limit of Megas per side per battle (default: no limit, see [Configuration](#configuration)).
- No new items, blocks or world data. Safe to add to or remove from an existing world.

## Screenshots

| Mega button still available after the first Mega | Charizard Mega Evolves |
|---|---|
| ![](screenshots/1-mega-button-lucario.png) | ![](screenshots/2-charizard-mega.png) |
| **Lucario Mega Evolves in the same turn** | **Mega Charizard X and Mega Lucario together** |
| ![](screenshots/3-lucario-same-turn.png) | ![](screenshots/4-two-megas.png) |

## Requirements

| | Version |
|---|---|
| Minecraft | 1.21.1 |
| Fabric Loader | 0.15 or newer |
| Fabric API | any for 1.21.1 |
| Cobblemon | 1.8.0 or newer (tested on 1.8.4) |
| Mega Showdown | tested on 1.3.3 and 1.4 |

## Installation

1. Download `MultiMega-<version>.jar` from the [Releases](../../releases) page.
2. Put it in the `mods` folder:
   - **Singleplayer:** your game or modpack instance `mods` folder.
   - **Server:** the server `mods` folder **and** every player's `mods` folder. The Mega button
     logic runs on the client, the battle rules run on the server, so both sides need the mod.
3. Start the game. Nothing else to set up.

To remove it, delete the jar. Battles go back to one Mega per battle.

## Configuration

The limit is set in a Showdown script inside the jar:
`data/multimega/mega_showdown/showdown/scripts/actions.js`

```js
multiMegaLimit: 6,
```

`6` means no limit (a team has at most 6 Pokémon). To change it without editing the jar, create a
datapack containing a file at the same path with your own value, put it in
`<world>/datapacks/` (or `<server>/world/datapacks/`) and run `/reload`.

The datapack's file replaces the whole script, so copy all of `actions.js` from the jar (open the jar as
a zip) and change only the number. A file with just the `multiMegaLimit` line would remove the Mega
logic. The datapack looks like this:

```
multimega-limit/
├── pack.mcmeta
└── data/multimega/mega_showdown/showdown/scripts/actions.js
```

with this `pack.mcmeta` (48 is the data pack format for Minecraft 1.21.1):

```json
{ "pack": { "pack_format": 48, "description": "MultiMega limit" } }
```

> **Important:** in that file use only `/* ... */` comments. Mega Showdown joins the script into a
> single line when loading it, so a `//` comment breaks the whole file.

## Troubleshooting

- **"You already have a Mega" outside of battle:** this message comes from Mega Showdown's own
  one-Mega-at-a-time lock in the overworld, not from battles. Run `/msdresetlock`, or set
  `"multipleMegas": true` in `config/mega_showdown/config.json`.
- **Only one Mega per battle still:** check that the mod is installed on **both** the server and the
  client, and that the Mega Showdown version is one listed under Requirements.

## Compatibility

- Built on top of Mega Showdown's own Showdown script loader; it only changes the Mega rules and
  leaves Z-Moves, Dynamax and Tera untouched.
- No known conflicts with the other mods in Cobbleverse.

## Building from source

```
gradle build
```

The jar is written to `build/libs/`.

## License

MIT, see [LICENSE](LICENSE). Copyright (c) 2026 FishyuMC.

MultiMega is an independent addon and is not affiliated with the Cobblemon or Mega Showdown teams.
Pokémon and all related names are trademarks of Nintendo, Game Freak and The Pokémon Company.

---

<a id="tiếng-việt"></a>

# MultiMega (Tiếng Việt)

Addon cho **Cobblemon** + **Mega Showdown**, bỏ luật "mỗi trận chỉ được Mega 1 con". Mọi Pokémon đang
cầm đúng Mega Stone đều được Mega Evolve 1 lần trong trận, và khi đấu đôi có thể Mega **nhiều con trong
cùng một lượt**.

Làm cho và đã test trong modpack **Cobbleverse**.

## Tính năng

- Mega nhiều Pokémon trong một trận (mỗi con vẫn chỉ Mega 1 lần).
- Đấu đôi: chọn Mega cho cả hai con trong cùng lượt, nút Mega không bị khoá sau con đầu tiên.
- Áp dụng cho cả người chơi lẫn NPC / Gym Leader nếu AI của họ chọn Mega.
- Chỉnh được số Mega tối đa mỗi bên trong một trận (mặc định: không giới hạn, xem [Tuỳ chỉnh](#tuỳ-chỉnh)).
- Không thêm vật phẩm, khối hay dữ liệu thế giới. Thêm vào hoặc gỡ khỏi world cũ đều an toàn.

## Yêu cầu

| | Phiên bản |
|---|---|
| Minecraft | 1.21.1 |
| Fabric Loader | 0.15 trở lên |
| Fabric API | bản nào cho 1.21.1 cũng được |
| Cobblemon | 1.8.0 trở lên (đã test 1.8.4) |
| Mega Showdown | đã test 1.3.3 và 1.4 |

## Cài đặt

1. Tải `MultiMega-<phiên bản>.jar` ở trang [Releases](../../releases).
2. Bỏ vào thư mục `mods`:
   - **Chơi đơn:** thư mục `mods` của game hoặc instance modpack.
   - **Server:** thư mục `mods` của server **và** của từng người chơi. Nút Mega chạy ở client, luật
     trận đấu chạy ở server, nên cả hai bên đều cần mod.
3. Vào game là dùng được, không cần cài thêm gì.

Muốn gỡ thì xoá file jar, trận đấu sẽ trở lại luật 1 Mega mỗi trận.

## Tuỳ chỉnh

Giới hạn nằm trong script Showdown bên trong file jar:
`data/multimega/mega_showdown/showdown/scripts/actions.js`

```js
multiMegaLimit: 6,
```

`6` nghĩa là không giới hạn (một đội tối đa 6 con). Muốn đổi mà không sửa jar: tạo một datapack có file
ở đúng đường dẫn trên với số bạn muốn, bỏ vào `<world>/datapacks/` (hoặc `<server>/world/datapacks/`)
rồi gõ `/reload`.

File trong datapack sẽ thay cả script, nên hãy chép nguyên `actions.js` từ jar ra (mở jar như file zip)
rồi chỉ sửa con số. Nếu file chỉ có mỗi dòng `multiMegaLimit` thì phần xử lý Mega sẽ mất. Datapack
trông như sau:

```
multimega-limit/
├── pack.mcmeta
└── data/multimega/mega_showdown/showdown/scripts/actions.js
```

với `pack.mcmeta` như sau (48 là định dạng data pack của Minecraft 1.21.1):

```json
{ "pack": { "pack_format": 48, "description": "MultiMega limit" } }
```

> **Lưu ý:** trong file đó chỉ dùng comment kiểu `/* ... */`. Mega Showdown gộp script thành một dòng
> khi nạp, nên comment `//` sẽ làm hỏng cả file.

## Xử lý lỗi

- **Báo "already have a Mega" khi ở ngoài trận:** đây là khoá "mỗi lúc 1 Mega" của chính Mega Showdown
  ngoài thế giới, không liên quan tới trận đấu. Gõ `/msdresetlock`, hoặc đặt `"multipleMegas": true`
  trong `config/mega_showdown/config.json`.
- **Vẫn chỉ Mega được 1 con:** kiểm tra mod đã cài ở **cả** server và client, và phiên bản Mega Showdown
  nằm trong bảng Yêu cầu.

## Tương thích

- Dùng chính bộ nạp script Showdown của Mega Showdown; chỉ đổi luật Mega, không đụng tới Z-Move,
  Dynamax hay Tera.
- Chưa thấy xung đột với các mod khác trong Cobbleverse.

## Tự build từ mã nguồn

```
gradle build
```

File jar nằm trong `build/libs/`.

## Giấy phép

MIT, xem [LICENSE](LICENSE). Bản quyền (c) 2026 FishyuMC.

MultiMega là addon độc lập, không liên kết với đội phát triển Cobblemon hay Mega Showdown. Pokémon và các
tên liên quan là thương hiệu của Nintendo, Game Freak và The Pokémon Company.
