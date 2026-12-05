// L-MOD Vault Offline Database (Auto-bundled by Steam Patch Sentinel)
window.GAMES_DATA = [
  {
    "id": "cyberpunk-2077",
    "rank": 1,
    "title": "Cyberpunk 2077",
    "titles": {
      "en": "Cyberpunk 2077",
      "zh-CN": "赛博朋克 2077",
      "zh-TW": "電馭叛客 2077",
      "ja": "サイバーパンク2077",
      "ko": "사이버펑크 2077",
      "ru": "Cyberpunk 2077",
      "de": "Cyberpunk 2077",
      "es": "Cyberpunk 2077"
    },
    "aliases": [
      "2077",
      "赛博朋克",
      "赛博朋克2077",
      "电驭叛客",
      "cyberpunk",
      "夜之城"
    ],
    "developer": "CD PROJEKT RED",
    "releaseYear": 2020,
    "genre": "Open World Action RPG",
    "steamRating": "92% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "~ (Cyber Engine Tweaks 快捷唤出)",
    "consoleEnableGuide": {
      "zh-CN": "1. 必须先安装 Cyber Engine Tweaks (CET) 核心前置，将解压后的 bin 文件夹直接放入《赛博朋克2077》安装根目录；\n2. 启动游戏，首次运行会在屏幕中央弹出热键绑定窗口，按一下键盘 ~ 键（或自定义键）完成绑定；\n3. 游戏内随时按下 ~ 键呼出 CET 控制台界面，直接将下列 Lua 指令复制粘贴到最下方输入框并按回车执行。指令按 2.0/2.13 版本的写法整理，没有逐条在游戏里实测，版本不同可能失效，执行前先手动存档。",
      "en": "1. Install Cyber Engine Tweaks (CET) first: extract the downloaded bin folder directly into the Cyberpunk 2077 install root directory.\n2. Launch the game; on first run a keybind window pops up in the middle of the screen — press ~ (or pick your own key) to bind it.\n3. In-game, press ~ any time to open the CET console overlay, paste any Lua command below into the input box at the bottom and press Enter to run it. The commands here are written for game version 2.0/2.13, were not individually tested in-game, may fail on other versions, and you should save manually before running anything."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "增加金钱 (100万)",
          "en": "Add Money (1,000,000)"
        },
        "command": "Game.AddToInventory(\"Items.money\", 1000000)",
        "desc": "直接增加 1,000,000 欧元现金",
        "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
      },
      {
        "name": {
          "zh-CN": "提升等级至满级 (60级)",
          "en": "Set Max Level (60)"
        },
        "command": "Game.SetLevel(\"Level\", 60)",
        "desc": "将角色人物等级直接拉满",
        "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
      },
      {
        "name": {
          "zh-CN": "声望直接拉满 (50级)",
          "en": "Max Street Cred (50)"
        },
        "command": "Game.SetLevel(\"StreetCred\", 50)",
        "desc": "解锁夜之城对应等级的中间人委托与义体医生商品购买权限",
        "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
      },
      {
        "name": {
          "zh-CN": "增加 50 点专精点数",
          "en": "Add Perk Points"
        },
        "command": "PlayerDevelopmentSystem.GetInstance(Game.GetPlayer()):GetDevelopmentData(Game.GetPlayer()):AddDevelopmentPoints(50, gamedataDevelopmentPointType.Primary)",
        "desc": "增加 50 点可用于解锁天赋树技能的专精点数（Perk Points）",
        "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
      },
      {
        "name": {
          "zh-CN": "添加太刀【觉】",
          "en": "Add Satori Katana"
        },
        "command": "Game.AddToInventory(\"Items.Preset_Katana_Saburo\", 1)",
        "desc": "荒坂三郎的佩剑，可向远处敌人跃进攻击并发动居合斩造成流血效果",
        "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
      },
      {
        "name": {
          "zh-CN": "添加强尼·银手同款手枪【马洛里安3516】",
          "en": "Add Malorian Arms 3516"
        },
        "command": "Game.AddToInventory(\"Items.Preset_Silverhand_3516\", 1)",
        "desc": "强尼·银手专属手枪，快速近战攻击可点燃敌人，但会消耗枪内剩余全部子弹",
        "source": "https://cyberpunk.fandom.com/wiki/Malorian_Arms_3516_(2077)"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Cyberpunk 2077\\archive\\pc\\mod",
    "mustHaveMods": [
      {
        "name": "Cyber Engine Tweaks",
        "category": "Core Framework",
        "desc": "提供 Mod 运行环境与游戏内控制台",
        "url": "https://www.nexusmods.com/cyberpunk2077/mods/107"
      },
      {
        "name": "redscript",
        "category": "Core Framework",
        "desc": "脚本扩展运行环境",
        "url": "https://www.nexusmods.com/cyberpunk2077/mods/1511"
      },
      {
        "name": "Native Settings UI",
        "category": "QoL",
        "desc": "在游戏设置菜单里直接调节MOD参数",
        "url": "https://www.nexusmods.com/cyberpunk2077/mods/3518"
      },
      {
        "name": "Let There Be Flight",
        "category": "Gameplay",
        "desc": "载具飞行MOD，在夜之城空中驾驶跑车",
        "url": "https://www.nexusmods.com/cyberpunk2077/mods/5208"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Items/Ammo (无限物品/弹药)"
      },
      {
        "key": "Num 4",
        "action": "Items Won’t Decrease (物品不减少)"
      },
      {
        "key": "Num 5",
        "action": "Healing Items No Cooldown (治疗物品无冷却)"
      },
      {
        "key": "Num 6",
        "action": "Grenades No Cooldown (手雷无冷却)"
      },
      {
        "key": "Num *",
        "action": "Projectile Launch System No Cooldown (投射物发射系统无冷却)"
      },
      {
        "key": "Num 7",
        "action": "No Reload (无需换弹)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "1.94B",
      "totalMods": "27,225",
      "checkedAt": "2026-11-20",
      "nexusDomain": "cyberpunk2077"
    },
    "consoleCategories": [
      {
        "category": "👑 角色等级、声望与基础属性 (Level, Street Cred & Attributes)",
        "commands": [
          {
            "name": {
              "zh-CN": "无限耐力",
              "en": "Infinite Stamina"
            },
            "code": "Game.InfiniteStamina(true)",
            "desc": "挥舞近战武器、疾跑、滑铲与突进零耐力损耗",
            "id": "cp_infinite_stamina",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/global"
          },
          {
            "name": {
              "zh-CN": "角色等级设为 60 级（满级）",
              "en": "Set Level 60"
            },
            "code": "Game.SetLevel(\"Level\", 60)",
            "desc": "将角色等级直接设置为 60 级（当前版本等级上限）。",
            "id": "cp_set_level_60",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "街头声望设为 50 级（满级）",
              "en": "Set Street Cred 50"
            },
            "code": "Game.SetLevel(\"StreetCred\", 50)",
            "desc": "将街头声望直接设置为 50 级（满级），解锁对应等级的中间人委托与义体医生商品。",
            "id": "cp_set_street_cred_50",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          }
        ]
      },
      {
        "category": "💰 财富、专精点数与义体容量 (Eddies, Perk Points & Cyberware Capacity)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 100 万欧元现金",
              "en": "Add 1,000,000 Eddies"
            },
            "code": "Game.AddToInventory(\"Items.money\", 1000000)",
            "desc": "给当前角色增加 1,000,000 欧元（游戏内货币）现金。",
            "id": "cp_add_1_000_000_eddies",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "获取 50 本特权专精技能书",
              "en": "Add 50 Perk Books"
            },
            "code": "Game.AddToInventory(\"Items.PerkPointSkillbook\", 50)",
            "desc": "获得 50 本特权点数技能书，可用于增加可投入天赋树的专精点数。",
            "id": "cp_add_50_perk_books",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Perk_Shard"
          },
          {
            "name": {
              "zh-CN": "获取 50 块义体容量扩张芯片",
              "en": "Add Cyberware Capacity Shards"
            },
            "code": "Game.AddToInventory(\"Items.CWCapacityPermaReward_Legendary\", 50)",
            "desc": "永久提升义体容量上限，可装备更多高阶义体。",
            "id": "cp_add_cyberware_capacity_shards",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Cyberware_Capacity_Shard"
          }
        ]
      },
      {
        "category": "🦾 2.0 & 往日之影 5++ 阶义体 (Cyberware Tier 5++)",
        "commands": [
          {
            "name": {
              "zh-CN": "斯安威斯坦「远地点」Tier 5++（时停系统）",
              "en": "Militech Apogee Sandevistan 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedSandevistanApogeePlusPlus\", 1)",
            "desc": "激活后可将时间减慢 85%，并提升暴击率、暴击伤害与爆头伤害；击杀敌人可延长时停持续时间并恢复体力。",
            "id": "cp_militech_apogee_sandevistan_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Militech_Apogee"
          },
          {
            "name": {
              "zh-CN": "「黑墙」网络接入仓 Canto Mk.6 5++",
              "en": "Militech Canto Mk.6 (Blackwall)"
            },
            "code": "Game.AddToInventory(\"Items.HauntedCyberdeck_LegendaryPlusPlus\", 1)",
            "desc": "扫描状态下可直接对敌人与设备发动快速破解，并解锁「黑墙网关」快速破解程序。",
            "id": "cp_militech_canto_mk_6_blackwall",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Militech_Canto"
          },
          {
            "name": {
              "zh-CN": "量子调谐器 Tier 5++ (前额皮质 - 重置CD)",
              "en": "Quantum Tuner 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedTimeBankLegendaryPlusPlus\", 1)",
            "desc": "其他已装备义体冷却耗尽时可立即重置其冷却时间（自身有 60 秒冷却），并被动降低全部义体的冷却时间。",
            "id": "cp_quantum_tuner_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Quantum_Tuner"
          },
          {
            "name": {
              "zh-CN": "蝾螈 Tier 5++ (前额皮质 - 击杀减CD)",
              "en": "Axolotl 5++"
            },
            "code": "Game.AddToInventory(\"Items.IconicAdvancedSubdermalCoProcessorLegendaryPlusPlus\", 1)",
            "desc": "每次消灭敌人立即恢复所有已装备义体最多 7.5% 的冷却时间。",
            "id": "cp_axolotl_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Axolotl"
          },
          {
            "name": {
              "zh-CN": "COX-2 网络体细胞优化器 Tier 5++ (快速破解暴击)",
              "en": "COX-2 Optimizer 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedBioConductorsLegendary_PlusPlus\", 1)",
            "desc": "使快速破解伤害可以造成暴击，暴击率 15%-35%，但会降低 RAM 上限。",
            "id": "cp_cox_2_optimizer_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Bioconductor"
          },
          {
            "name": {
              "zh-CN": "副心脏 Tier 5++ (循环系统 - 满血复活)",
              "en": "Second Heart 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedSecondHeartLegendaryPlusPlus\", 1)",
            "desc": "生命值归零时可触发一次满血复活，之后有 220-300 秒的冷却时间。",
            "id": "cp_second_heart_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Second_Heart"
          },
          {
            "name": {
              "zh-CN": "生物监测 Tier 5++ (循环系统 - 自动回血)",
              "en": "Biomonitor 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedBiomonitorLegendaryPlusPlus\", 1)",
            "desc": "生命值低于 50% 时自动使用已装备的治疗物品回复生命。",
            "id": "cp_biomonitor_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Biomonitor"
          },
          {
            "name": {
              "zh-CN": "大猩猩手臂 Tier 5++ (手臂 - 物理怪力)",
              "en": "Gorilla Arms 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedStrongArmsLegendaryPlusPlus\", 1)",
            "desc": "近战武器，攻击造成物理伤害并有流血几率，肉体属性检定 +6。",
            "id": "cp_gorilla_arms_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Gorilla_Arms"
          },
          {
            "name": {
              "zh-CN": "螳螂刀 Tier 5++ (手臂 - 飞跃突刺)",
              "en": "Mantis Blades 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedMantisBladesLegendaryPlusPlus\", 1)",
            "desc": "手臂拔出双刃武器，可近战快速连斩，也可向目标发起跳跃突袭造成大量伤害。",
            "id": "cp_mantis_blades_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Mantis_Blades"
          },
          {
            "name": {
              "zh-CN": "单分子线 Tier 5++ (手臂 - 智力黑客范围鞭击)",
              "en": "Monowire 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedNanoWiresLegendaryPlusPlus\", 1)",
            "desc": "鞭状武器，可同时抽打多名敌人，并留有一个可装入快速破解的插槽。",
            "id": "cp_monowire_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Monowire"
          },
          {
            "name": {
              "zh-CN": "射弹发射系统 Tier 5++ (手臂 - 火炮轰炸)",
              "en": "Projectile Launcher 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedProjectileLauncherLegendaryPlusPlus\", 1)",
            "desc": "手臂微型高爆火箭发射器，配合圣物天赋可连射五发集束炸弹",
            "id": "cp_projectile_launcher_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Projectile_Launch_System"
          },
          {
            "name": {
              "zh-CN": "强化肌腱 Tier 5++ (腿部 - 二段跳)",
              "en": "Reinforced Tendons (Double Jump) 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedBoostedTendonsLegendaryPlusPlus\", 1)",
            "desc": "装备后可在空中进行二段跳跃，便于攀爬与移动。",
            "id": "cp_reinforced_tendons_double_jump_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Reinforced_Tendons"
          },
          {
            "name": {
              "zh-CN": "光学迷彩 Tier 5++ (表皮系统 - 隐身)",
              "en": "Optical Camo 5++"
            },
            "code": "Game.AddToInventory(\"Items.AdvancedOpticalCamoLegendaryPlusPlus\", 1)",
            "desc": "激活后一段时间内（4-7 秒）大幅降低敌人发现你的概率（最高 90%），战斗中也更难被命中，之后有 50-70 秒冷却时间。",
            "id": "cp_optical_camo_5",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Optical_Camo"
          }
        ]
      },
      {
        "category": "🧲 奇美拉核心武器插件 (Chimera Core Mods)",
        "commands": [
          {
            "name": {
              "zh-CN": "爆裂穿透 (Firecracker - 动能武器变高爆弹)",
              "en": "Chimera Firecracker Mod"
            },
            "code": "Game.AddToInventory(\"Items.ChimeraPowerMod\", 1)",
            "desc": "狗镇任务后可获得的插件，为动能武器的普通子弹替换为爆炸弹药（若武器已带爆炸弹药则提升其伤害）。",
            "id": "cp_chimera_firecracker_mod",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Firecracker"
          },
          {
            "name": {
              "zh-CN": "壁垒 (Wallpuncher - 科技武器蓄力穿透)",
              "en": "Chimera Wallpuncher Mod"
            },
            "code": "Game.AddToInventory(\"Items.ChimeraTechMod\", 1)",
            "desc": "科技武器蓄力上限提升至 200%（不增加蓄力时间），护甲穿透能力翻倍，穿透掩体时无伤害惩罚。",
            "id": "cp_chimera_wallpuncher_mod",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Wallpuncher"
          },
          {
            "name": {
              "zh-CN": "智能电涌 (Hackatomy - 智能武器几率附加快速破解)",
              "en": "Chimera Hackatomy Mod"
            },
            "code": "Game.AddToInventory(\"Items.ChimeraSmartMod\", 1)",
            "desc": "智能武器命中要害时有 5% 几率附加快速破解效果，依命中部位不同而不同：头部致盲式干扰、手臂武器故障、腿部行动迟缓、躯干义体故障。",
            "id": "cp_chimera_hackatomy_mod",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Hackatomy"
          },
          {
            "name": {
              "zh-CN": "斩首断肢 (Severance)",
              "en": "Chimera Severance Mod"
            },
            "code": "Game.AddToInventory(\"Items.ChimeraMeleeMod\", 1)",
            "desc": "敌人生命低于 50% 时，每次击中头部或四肢有 20% 概率瞬间斩首或砍断肢体直接处决。",
            "id": "cp_chimera_severance_mod",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Severance"
          },
          {
            "name": {
              "zh-CN": "活动的奇美拉核心原料 (Active Chimera Core)",
              "en": "Active Chimera Core"
            },
            "code": "Game.AddToInventory(\"Items.Q302_Chimera_Core\", 1)",
            "desc": "《往日之影》任务中获得的奇美拉原型核心道具，可用于合成奇美拉武器插件，也可摆放在公寓中展示。",
            "id": "cp_active_chimera_core",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Active_Chimera_Core"
          }
        ]
      },
      {
        "category": "💾 传奇快速破解程序与黑墙网关 (Legendary Quickhacks & Blackwall)",
        "commands": [
          {
            "name": {
              "zh-CN": "黑墙网关快速破解 (Blackwall Gateway)",
              "en": "Blackwall Gateway Program"
            },
            "code": "Game.AddToInventory(\"Items.BlackWallProgramLvl4\", 1)",
            "desc": "释放黑墙程序，可在 20 米内跳跃感染最多 3 名敌人造成致命伤害；机甲、无人机、炮塔等机械类敌人会被直接瘫痪。",
            "id": "cp_blackwall_gateway_program",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Blackwall_Gateway"
          },
          {
            "name": {
              "zh-CN": "赛博精神病 (Cyberpsychosis Tier 5)",
              "en": "Cyberpsychosis Quickhack"
            },
            "code": "Game.AddToInventory(\"Items.MadnessLvl4Program\", 1)",
            "desc": "强制目标攻击附近的友方或敌方单位，周围没有可攻击目标时则会自尽。",
            "id": "cp_cyberpsychosis_quickhack",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Cyberpsychosis_(quickhack)"
          },
          {
            "name": {
              "zh-CN": "自杀 (Suicide Tier 5)",
              "en": "Suicide Quickhack"
            },
            "code": "Game.AddToInventory(\"Items.SuicideLvl4Program\", 1)",
            "desc": "强制目标举枪自尽，直接淘汰该敌人。",
            "id": "cp_suicide_quickhack",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Suicide"
          },
          {
            "name": {
              "zh-CN": "系统崩溃 (System Collapse Tier 5 - 潜行昏迷)",
              "en": "System Collapse Quickhack"
            },
            "code": "Game.AddToInventory(\"Items.SystemCollapseLvl4Program\", 1)",
            "desc": "使目标神经系统瞬间瘫痪并无声昏迷，该快速破解无法被追踪。",
            "id": "cp_system_collapse_quickhack",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/System_Collapse"
          },
          {
            "name": {
              "zh-CN": "突触熔断 (Synapse Burnout Tier 5)",
              "en": "Synapse Burnout Quickhack"
            },
            "code": "Game.AddToInventory(\"Items.BrainMeltLvl4Program\", 1)",
            "desc": "造成持续伤害，消耗 RAM 越多伤害越高（最高 +300%，图标版本 +400%）；搭配超频使用时，击杀目标可延长超频持续时间。",
            "id": "cp_synapse_burnout_quickhack",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Synapse_Burnout"
          },
          {
            "name": {
              "zh-CN": "连环短路 (Short Circuit Tier 5)",
              "en": "Short Circuit Quickhack"
            },
            "code": "Game.AddToInventory(\"Items.EMPOverloadLvl4Program\", 1)",
            "desc": "造成电击伤害，对机械、无人机与炮塔等目标伤害更高。",
            "id": "cp_short_circuit_quickhack",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Short_Circuit"
          }
        ]
      },
      {
        "category": "⚔️ 往日之影 (Phantom Liberty) 传奇武器",
        "commands": [
          {
            "name": {
              "zh-CN": "厄瑞玻斯 (Erebus - 黑墙 AI 冲锋枪)",
              "en": "Erebus Blackwall SMG"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Borg4a_HauntedGun\", 1)",
            "desc": "子弹带有来自黑墙的能量，对低生命值的敌人效果更好。",
            "id": "cp_erebus_blackwall_smg",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Erebus"
          },
          {
            "name": {
              "zh-CN": "军用科技大力神 3AX (Hercules 3AX 原型突击步枪)",
              "en": "Militech Hercules 3AX"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Hercules_Prototype\", 1)",
            "desc": "智能步枪，命中有几率使敌人中剧毒（中毒目标更易被暴击），击杀后目标会爆炸并留下酸池。",
            "id": "cp_militech_hercules_3ax",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Militech_Hercules_3AX"
          },
          {
            "name": {
              "zh-CN": "罗斯科 (Rosco - 道奇专属动能左轮)",
              "en": "Rosco Power Revolver"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Overture_Dodger\", 1)",
            "desc": "击中敌人腿部更容易使其倒地，倒地后爆头射击必定触发暴击。",
            "id": "cp_rosco_power_revolver",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Rosco"
          },
          {
            "name": {
              "zh-CN": "尖牙 (Fang - 库尔特·汉森上校战术飞刀)",
              "en": "Fang Iconic Knife"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Knife_Kurtz_1\", 1)",
            "desc": "投掷命中可使敌人残废（无法逃跑），近战连续攻击伤害会提升。",
            "id": "cp_fang_iconic_knife",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "白头鹰 (Bald Eagle - 汉森上校重型左轮)",
              "en": "Bald Eagle Revolver"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Metel_Kurt\", 1)",
            "desc": "左轮手枪，配合飞刀「尖牙」命中敌人腿部后朝同一部位射击可将其炸碎并收回飞刀，对移动目标更有效；自带爆炸弹药。",
            "id": "cp_bald_eagle_revolver",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Bald_Eagle"
          },
          {
            "name": {
              "zh-CN": "野狗 (Wild Dog - 汉森上校机枪)",
              "en": "Wild Dog LMG"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Defender_Kurt\", 1)",
            "desc": "连续命中可提升射速与暴击率，弹药打空后快速近战攻击伤害大幅提升。",
            "id": "cp_wild_dog_lmg",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Wild_Dog"
          },
          {
            "name": {
              "zh-CN": "阿加乌 (Agaou - 巫毒帮重型战术飞斧)",
              "en": "Agaou Iconic Axe"
            },
            "code": "Game.AddToInventory(\"Items.Preset_VB_Axe\", 1)",
            "desc": "投掷战斧，暴击命中会产生冲击波，可对范围内多名敌人造成伤害。",
            "id": "cp_agaou_iconic_axe",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Agaou"
          },
          {
            "name": {
              "zh-CN": "斯塔福 (Amstaff - 动能重型霰弹枪)",
              "en": "Amstaff Iconic Shotgun"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Crusher_Amazon\", 1)",
            "desc": "霰弹枪，击杀或肢解敌人后提升移动速度，移动越快伤害越高。",
            "id": "cp_amstaff_iconic_shotgun",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Amstaff"
          },
          {
            "name": {
              "zh-CN": "罗刹 (Rasetsu - 狗镇科技狙击枪)",
              "en": "Rasetsu Tech Sniper"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Rasetsu_Prototype\", 1)",
            "desc": "蓄力射击的子弹可穿透敌人并自动偏转弹道，命中多个目标。",
            "id": "cp_rasetsu_tech_sniper",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Tsunami_Rasetsu"
          },
          {
            "name": {
              "zh-CN": "逃兵 (Dezerter - 双管霰弹枪)",
              "en": "Dezerter Shotgun"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Testera_Nicolas\", 1)",
            "desc": "近距离威力很高的霰弹枪，击杀敌人后会短暂被火焰包裹并获得移速加成与更高的伤害减免几率（生命值过低时不触发）。",
            "id": "cp_dezerter_shotgun",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Dezerter"
          }
        ]
      },
      {
        "category": "🗡️ 原版标志性武器合集 (Classic Iconic Arsenal)",
        "commands": [
          {
            "name": {
              "zh-CN": "觉 (Satori - 荒坂三郎传家太刀)",
              "en": "Satori Katana"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_Saburo\", 1)",
            "desc": "可向远处敌人跃进攻击；收刀状态下长按攻击键发动居合斩，必定造成流血，若敌人已被「涅槃」附加流血则改为造成大出血（持续扣敌血并回复自身生命）。",
            "id": "cp_satori_katana",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "涅槃 (Nehan - 荒坂三郎随身刺刀)",
              "en": "Nehan Knife"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Tanto_Saburo\", 1)",
            "desc": "投掷刺入敌人引发持续流血，搭配太刀「觉」触发双重吸血大出血",
            "id": "cp_nehan_knife",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "妖刀白虎 (Byakko - 冲刺瞬斩太刀)",
              "en": "Byakko Katana"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_Wakako\", 1)",
            "desc": "冈田和子委托全清奖励：挥刀可向敌人跃进突击，击杀目标后可短暂进行连续快速攻击。",
            "id": "cp_byakko_katana",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "炙土 (Gwynbleidd - 巫师联动白狼钢剑)",
              "en": "Gwynbleidd Witcher Sword"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Sword_Witcher\", 1)",
            "desc": "对首领级敌人造成更高伤害；连续快速击杀敌人后一段时间内攻击必定暴击，生命值过低时攻击也必定暴击。",
            "id": "cp_gwynbleidd_witcher_sword",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "吹毛求疵 (Errata - 2.0 太刀)",
              "en": "Errata Thermal Katana"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_E3\", 1)",
            "desc": "可向敌人跃进攻击；攻击处于燃烧状态的目标必定触发暴击。",
            "id": "cp_errata_thermal_katana",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "尽忠丸 (Jinchu-Maru - 织田太刀)",
              "en": "Jinchu-Maru Katana"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_Takemura\", 1)",
            "desc": "连击最后一击必定暴击；光学迷彩激活时所有攻击都会暴击并可向目标突进；对精英敌人伤害更高。",
            "id": "cp_jinchu_maru_katana",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "爪磨 (Tsumetogi - 荒坂电击太刀)",
              "en": "Tsumetogi Katana"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_Hiromi\", 1)",
            "desc": "攻击附带少量电击伤害并有几率使敌人触电；非常规攻击伤害更高。",
            "id": "cp_tsumetogi_katana",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "鸡尾酒棒 (Cocktail Stick - 云顶粉红光学太刀)",
              "en": "Cocktail Stick"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Katana_Cocktail\", 1)",
            "desc": "艾芙琳更衣室拾取；光学迷彩激活时命中敌人会造成持续时间更长的流血效果。",
            "id": "cp_cocktail_stick",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "毒刺 (Stinger - 蝎子遗物飞刀)",
              "en": "Stinger Knife"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Knife_Stinger\", 1)",
            "desc": "蝎子留给阿德卡多的遗物，命中必定附加剧毒与大流血",
            "id": "cp_stinger_knife",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Stinger"
          },
          {
            "name": {
              "zh-CN": "蓝牙 (Blue Fang - 神经昏睡飞刀)",
              "en": "Blue Fang Knife"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Neurotoxin_Knife_Iconic\", 1)",
            "desc": "命中后使敌人硬直：爆头 1 秒后、其他部位 3 秒后触发；非战斗状态下的敌人会立即被击晕。",
            "id": "cp_blue_fang_knife",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "猎头 (Headhunter - 朋克标记飞刀)",
              "en": "Headhunter Knife"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Punk_Knife_Iconic\", 1)",
            "desc": "命中后标记目标，之后用任意武器命中其头部可造成 200% 伤害，并收回飞刀、清除标记。",
            "id": "cp_headhunter_knife",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          },
          {
            "name": {
              "zh-CN": "马洛里安 3516 (强尼·银手专属动能手枪)",
              "en": "Malorian Arms 3516"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Silverhand_3516\", 1)",
            "desc": "强尼·银手专属手枪，快速近战攻击可点燃敌人并造成大量伤害，但会消耗枪内剩余全部子弹。",
            "id": "cp_malorian_arms_3516",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Malorian_Arms_3516_(2077)"
          },
          {
            "name": {
              "zh-CN": "守望 (Overwatch - 帕南专属消音狙击枪)",
              "en": "Overwatch Sniper"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Grad_Panam\", 1)",
            "desc": "狙击步枪，自带消音器并提升换弹速度。",
            "id": "cp_overwatch_sniper",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Overwatch"
          },
          {
            "name": {
              "zh-CN": "八星冲 (Ba Xing Chong - 亚当·重锤智能霰弹枪)",
              "en": "Ba Xing Chong"
            },
            "code": "Game.AddToInventory(\"Items.Legendary_Zhuo_Eight_Star\", 1)",
            "desc": "重锤秘密储藏室获取，智能霰弹武器，可发射爆炸弹药并同时锁定最多 6 名敌人，爆炸范围较大（对自己也有伤害风险）；生命值较低时换弹更快、灼烧几率更高。",
            "id": "cp_ba_xing_chong",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Ba_Xing_Chong"
          },
          {
            "name": {
              "zh-CN": "胆识 (Guts - 赛博浪客联动丽贝卡霰弹枪)",
              "en": "Guts Shotgun (Rebecca)"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Carnage_Edgerunners\", 1)",
            "desc": "荒坂塔下拾取，霰弹枪，射速与伤害提升，但精准度下降。",
            "id": "cp_guts_shotgun_rebecca",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Guts"
          },
          {
            "name": {
              "zh-CN": "寡妇制造者 (Widow Maker - 帕南支线纳什精准步枪)",
              "en": "Widow Maker"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Achilles_Nash\", 1)",
            "desc": "科技步枪，每次射击发射两发子弹并造成化学伤害，提升中毒几率；蓄力射击伤害更高。",
            "id": "cp_widow_maker",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Widow_Maker"
          },
          {
            "name": {
              "zh-CN": "同志的铁锤 (Comrade's Hammer - 单发爆轰左轮)",
              "en": "Comrade's Hammer"
            },
            "code": "Game.AddToInventory(\"Items.Legendary_Burya_Comrade\", 1)",
            "desc": "左轮手枪，弹膛改装为单发高爆弹，快速近战攻击后会自动装填。",
            "id": "cp_comrade_s_hammer",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Comrade's_Hammer"
          },
          {
            "name": {
              "zh-CN": "四季宝 (Skippy - 话痨跳跳枪)",
              "en": "Skippy Smart Pistol"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Yukimura_Skippy\", 1)",
            "desc": "会说话的智能手枪，可在「仁慈新人」（专打肢体）与「冷血杀手」（专打头部）两种模式间切换。",
            "id": "cp_skippy_smart_pistol",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Skippy"
          },
          {
            "name": {
              "zh-CN": "应龙 (Yinglong - 智能冲锋枪)",
              "en": "Yinglong Smart SMG"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Dian_Yinglong\", 1)",
            "desc": "智能冲锋枪，子弹可追踪目标，并有几率造成额外电击伤害与小范围 EMP 效果。",
            "id": "cp_yinglong_smart_smg",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Yinglong"
          },
          {
            "name": {
              "zh-CN": "原型信玄 Mk.V (Shingen Mk.V - 荒坂高爆智能冲锋)",
              "en": "Shingen Mk.V Prototype"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Shingen_Prototype\", 1)",
            "desc": "荒坂工业园集装箱获取，智能冲锋枪，子弹可自动锁定最多 3 个目标并发射爆炸弹药，灼烧几率提升。",
            "id": "cp_shingen_mk_v_prototype",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Prototype:_Shingen_Mark_V"
          },
          {
            "name": {
              "zh-CN": "傲慢 (Pride - 罗格的传奇动能手枪)",
              "en": "Pride Pistol (Rogue)"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Liberty_Rogue\", 1)",
            "desc": "结局击败亚当·重锤后掉落，手枪，首发必定暴击，生命值较高时爆头伤害提升，对精英敌人的爆头伤害也有加成。",
            "id": "cp_pride_pistol_rogue",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Pride"
          },
          {
            "name": {
              "zh-CN": "阿姆内斯蒂 (Amnesty - 卡西迪打靶左轮)",
              "en": "Amnesty Revolver"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Overture_Cassidy\", 1)",
            "desc": "左轮手枪，拔枪后快速腰射爆头必定触发暴击伤害。",
            "id": "cp_amnesty_revolver",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Amnesty"
          },
          {
            "name": {
              "zh-CN": "逍遥快活 (Sir John Phallustiff - 斯托特钝器)",
              "en": "Sir John Phallustiff"
            },
            "code": "Game.AddToInventory(\"Items.Preset_Dildo_Stout\", 1)",
            "desc": "汽车旅馆幽会获得的钝器武器，攻击为非致命。",
            "id": "cp_sir_john_phallustiff",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/for-mod-creators/references-lists-and-overviews/cheat-sheet-tweak-ids/weapons/iconic-effects-by-weapon"
          }
        ]
      },
      {
        "category": "🚗 载具解锁与名车 (Vehicles)",
        "commands": [
          {
            "name": {
              "zh-CN": "解锁全部载具",
              "en": "Unlock All Vehicles"
            },
            "code": "vs = Game.GetVehicleSystem() vs:EnableAllPlayerVehicles()",
            "desc": "使用后可通过呼叫菜单（按 V）直接召唤游戏中所有已登记的汽车、卡车与摩托车。",
            "id": "cp_unlock_all_vehicles",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/systems/vehiclesystem"
          },
          {
            "name": {
              "zh-CN": "强尼·银手保时捷 911 Turbo (930)",
              "en": "Porsche 911 Turbo"
            },
            "code": "Game.GetVehicleSystem():EnablePlayerVehicle(\"Vehicle.v_sport2_porsche_911turbo_player\", true, false)",
            "desc": "1977 年经典复古涂装全碳纤维传奇座驾",
            "id": "cp_porsche_911_turbo",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyberpunk-2077-modding/modding-guides/vehicles/changing-handling-and-speed-for-modded-vehicles"
          },
          {
            "name": {
              "zh-CN": "古德拉 Turbo-R V-Tech (封面野兽肌肉车)",
              "en": "Quadra Turbo-R V-Tech"
            },
            "code": "Game.GetVehicleSystem():EnablePlayerVehicle(\"Vehicle.v_sport1_quadra_turbo_r_player\", true, false)",
            "desc": "2077 官方宣传片封面代表座驾，排气管喷射烈焰",
            "id": "cp_quadra_turbo_r_v_tech",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/systems/vehiclesystem"
          },
          {
            "name": {
              "zh-CN": "草薙刃 CT-3X (红神阿基拉同款摩托)",
              "en": "Yaiba Kusanagi CT-3X"
            },
            "code": "Game.GetVehicleSystem():EnablePlayerVehicle(\"Vehicle.v_sportbike1_yaiba_kusanagi_player\", true, false)",
            "desc": "致敬《阿基拉》金田摩托，弯道加速极速王",
            "id": "cp_yaiba_kusanagi_ct_3x",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Yaiba_Kusanagi_CT-3X"
          }
        ]
      },
      {
        "category": "👕 传奇时装与边缘行者外观 (Iconic Sets & Edgerunners)",
        "commands": [
          {
            "name": {
              "zh-CN": "强尼·银手的飞行员偏光太阳镜",
              "en": "Silverhand Aviators"
            },
            "code": "Game.AddToInventory(\"Items.Q005_Johnny_Glasses\", 1)",
            "desc": "强尼标志性金边反光墨镜",
            "id": "cp_silverhand_aviators",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Johnny's_aviators"
          },
          {
            "name": {
              "zh-CN": "强尼·银手的武侍乐队无袖背心",
              "en": "Silverhand Tank Top"
            },
            "code": "Game.AddToInventory(\"Items.Q005_Johnny_Shirt\", 1)",
            "desc": "SAMURAI 火焰恶魔标志战损印花背心",
            "id": "cp_silverhand_tank_top",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Johnny's_tank_top"
          },
          {
            "name": {
              "zh-CN": "强尼·银手的复古羊毛防弹皮夹克",
              "en": "Silverhand Replica Jacket"
            },
            "code": "Game.AddToInventory(\"Items.SQ031_Samurai_Jacket\", 1)",
            "desc": "背后带有发光领口与武侍队徽的经典皮衣",
            "id": "cp_silverhand_replica_jacket",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "强尼·银手的紧身修身皮裤",
              "en": "Silverhand Leather Pants"
            },
            "code": "Game.AddToInventory(\"Items.Q005_Johnny_Pants\", 1)",
            "desc": "摇滚小子经典皮裤",
            "id": "cp_silverhand_leather_pants",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Johnny's_pants"
          },
          {
            "name": {
              "zh-CN": "强尼·银手的金属包头重型牛仔靴",
              "en": "Silverhand Cowboy Boots"
            },
            "code": "Game.AddToInventory(\"Items.Q005_Johnny_Shoes\", 1)",
            "desc": "带有防弹钢板脚尖包头的复古长靴",
            "id": "cp_silverhand_cowboy_boots",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Johnny's_shoes"
          },
          {
            "name": {
              "zh-CN": "大卫·马丁内斯的急救荧光黄夹克",
              "en": "David Martinez Jacket"
            },
            "code": "Game.AddToInventory(\"Items.MQ049_martinez_jacket\", 1)",
            "desc": "《赛博浪客》联动救护队荧光黄大衣，背印边缘行者绿标",
            "id": "cp_david_martinez_jacket",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/David's_Jacket"
          }
        ]
      },
      {
        "category": "🛠️ 满级制造组件与军火弹药 (Crafting & Max Ammo)",
        "commands": [
          {
            "name": {
              "zh-CN": "金色 5 阶武器组件 x1000",
              "en": "Tier 5 Weapon Components x1000"
            },
            "code": "Game.AddToInventory(\"Items.LegendaryMaterial1\", 1000)",
            "desc": "可用于将武器升级至 Tier 5++ 传奇品阶。",
            "id": "cp_tier_5_weapon_components_x1000",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "金色 5 阶快速破解组件 x1000",
              "en": "Tier 5 Quickhack Components x1000"
            },
            "code": "Game.AddToInventory(\"Items.QuickHackLegendaryMaterial1\", 1000)",
            "desc": "用于制造高阶黑客快速破解程序，如赛博精神病、突触熔断等。",
            "id": "cp_tier_5_quickhack_components_x1000",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "CS-1 泰攀 (CS-1 Taipan)",
              "en": "CS-1 Taipan"
            },
            "code": "Game.AddToInventory(\"Items.w_silencer_01\", 1)",
            "desc": "+100% 潜行伤害，但造成 -20%~-5% 的基础伤害（Militech 制造的消音器）。",
            "id": "cp_xc_10_alecto_silencer",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/CS-1_Taipan"
          },
          {
            "name": {
              "zh-CN": "金津高科技短距离全息瞄具",
              "en": "Kanetsugu Scope"
            },
            "code": "Game.AddToInventory(\"Items.w_att_scope_short_07\", 1)",
            "desc": "视野极其开阔清晰，科技与动能手枪步枪通用",
            "id": "cp_kanetsugu_scope",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://cyberpunk.fandom.com/wiki/Kanetsugu"
          },
          {
            "name": {
              "zh-CN": "手枪/左轮弹药补满 1000 发",
              "en": "Max Handgun Ammo"
            },
            "code": "Game.AddToInventory(\"Ammo.HandgunAmmo\", 1000)",
            "desc": "补满手枪随身弹药箱",
            "id": "cp_max_handgun_ammo",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "突击步枪/冲锋枪弹药补满 1000 发",
              "en": "Max Rifle Ammo"
            },
            "code": "Game.AddToInventory(\"Ammo.RifleAmmo\", 1000)",
            "desc": "补满自动步枪弹药",
            "id": "cp_max_rifle_ammo",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "散弹枪弹药补满 500 发",
              "en": "Max Shotgun Ammo"
            },
            "code": "Game.AddToInventory(\"Ammo.ShotgunAmmo\", 500)",
            "desc": "补满重喷弹药",
            "id": "cp_max_shotgun_ammo",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          },
          {
            "name": {
              "zh-CN": "狙击步枪穿甲弹药补满 200 发",
              "en": "Max Sniper Ammo"
            },
            "code": "Game.AddToInventory(\"Ammo.SniperRifleAmmo\", 200)",
            "desc": "补满重型狙击穿甲弹",
            "id": "cp_max_sniper_ammo",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          }
        ]
      },
      {
        "category": "⏱️ 游戏时间与昼夜流速掌控 (Time of Day & Time Freeze)",
        "commands": [
          {
            "name": {
              "zh-CN": "时间直接调节至正午 12:00 (阳光直射)",
              "en": "Set Time: 12:00 Noon"
            },
            "code": "Game.GetTimeSystem():SetGameTimeByHMS(12, 0, 0)",
            "desc": "将游戏内时间设置为正午 12:00。",
            "id": "cp_set_time_12_00_noon",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/cet-functions-deprecated/misc-deprecated/getters-functions-deprecated"
          },
          {
            "name": {
              "zh-CN": "时间直接调节至子夜 00:00 (赛博霓虹夜色)",
              "en": "Set Time: Midnight 00:00"
            },
            "code": "Game.GetTimeSystem():SetGameTimeByHMS(0, 0, 0)",
            "desc": "将游戏内时间设置为凌晨 00:00（夜晚，霓虹灯光效果更明显）。",
            "id": "cp_set_time_midnight_00_00",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/systems/timesystem"
          },
          {
            "name": {
              "zh-CN": "冻结游戏时间流逝（拍照用）",
              "en": "Freeze Time Progression"
            },
            "code": "Game.GetTimeSystem():SetPausedState(true, \"\")",
            "desc": "暂停游戏内时间流逝，光影角度保持不变，便于拍照构图。",
            "id": "cp_freeze_time_progression",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/systems/timesystem"
          },
          {
            "name": {
              "zh-CN": "解除时间冻结恢复时间流逝",
              "en": "Unfreeze Time Progression"
            },
            "code": "Game.GetTimeSystem():SetPausedState(false, \"\")",
            "desc": "恢复原版正常 24 小时自然日夜更迭",
            "id": "cp_unfreeze_time_progression",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/~/revisions/AVl9J0JRq4OVZmDb0jHj/functions/systems/timesystem"
          }
        ]
      },
      {
        "category": "📜 隐藏结局解锁 (Secret Endings)",
        "commands": [
          {
            "name": {
              "zh-CN": "设置强尼友谊剧情标记（隐藏结局前置）",
              "en": "Unlock Secret Ending (Solo Raid)"
            },
            "code": "Game.GetQuestsSystem():SetFactStr(\"sq032_johnny_friend\", 1)",
            "desc": "将与强尼友谊相关的剧情标记设为 1，这是解锁隐藏结局（天台单人结局选项）的前置条件之一。",
            "id": "cp_unlock_secret_ending_solo_raid",
            "syntax_type": "lua_function",
            "framework_required": "Cyber Engine Tweaks",
            "source": "https://wiki.redmodding.org/cyber-engine-tweaks/console/console/how-do-i"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "cet",
        "title": "Cyber Engine Tweaks",
        "author": "yamashi",
        "category": "核心运行库 (Core Framework)",
        "desc": "为 Mod 开发者提供 Lua 脚本框架，并提供游戏内按键控制台；同时修复了游戏的一处原生内存安全漏洞。",
        "dependencies": [
          "None"
        ],
        "installPath": "Cyberpunk 2077\\bin\\x64\\plugins\\cyber_engine_tweaks\\",
        "installSteps": [
          "1. 下载压缩包解压，将 bin 文件夹直接放入《赛博朋克2077》安装根目录；",
          "2. 启动游戏，首次启动屏幕中央会弹出热键绑定窗口，按下键盘 ~ 键绑定；",
          "3. 后续游戏中随时按下 ~ 键即可呼出控制台，用于运行 Lua 脚本与部分作弊指令。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/107",
        "version": "1.38.1",
        "downloads": "20.4M",
        "endorsements": "248.6K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "red4ext",
        "title": "RED4ext",
        "author": "WopsS",
        "category": "核心扩展 (Core Library)",
        "desc": "扩充 REDengine 4 脚本引擎，是 ArchiveXL、TweakXL 与装备扩展模组的前置底层。",
        "dependencies": [
          "None"
        ],
        "installPath": "Cyberpunk 2077\\red4ext\\",
        "installSteps": [
          "1. 将 red4ext 文件夹直接复制到游戏根目录；",
          "2. 确保在游戏更新后同步更新此核心文件。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/2380",
        "version": "1.31.1",
        "downloads": "14.1M",
        "endorsements": "166.9K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "archive-xl",
        "title": "ArchiveXL",
        "author": "psiberx",
        "category": "资源前置 (Resource Loader)",
        "desc": "扩展游戏的资源加载方式，可在不覆盖原版文件的情况下加载额外的服装、发型与义体外观模组。",
        "dependencies": [
          "RED4ext"
        ],
        "installPath": "Cyberpunk 2077\\red4ext\\plugins\\ArchiveXL\\",
        "installSteps": [
          "1. 将压缩包解压拖拽入游戏根目录覆盖；",
          "2. 建议搭配 TweakXL 一起使用，以提升外观类 Mod 的兼容性。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/4198",
        "version": "1.28.8",
        "downloads": "14.5M",
        "endorsements": "150.0K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "tweak-xl",
        "title": "TweakXL",
        "author": "psiberx",
        "category": "数值前置 (TweakDB Extension)",
        "desc": "无需修改游戏核心 TweakDB 二进制文件，直接通过外部脚本注入新武器、新词条与新属性数值。",
        "dependencies": [
          "RED4ext"
        ],
        "installPath": "Cyberpunk 2077\\red4ext\\plugins\\TweakXL\\",
        "installSteps": [
          "1. 解压放入游戏根目录；",
          "2. 自动兼容所有支持 TweakXL 的武器/服装模组。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/4197",
        "version": "1.12.2",
        "downloads": "12.5M",
        "endorsements": "137.6K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "amm",
        "title": "AMM - Appearance Menu Mod",
        "author": "MaximiliumM",
        "category": "随从外观与拍照导演 (Tool)",
        "desc": "功能菜单类 Mod，可召唤朱迪、帕南、强尼等 NPC 作为随从同行、更换 NPC 外观、摆放家具装饰房间，并提供拍照模式的灯光与镜头控制。",
        "dependencies": [
          "Cyber Engine Tweaks"
        ],
        "installPath": "Cyberpunk 2077\\bin\\x64\\plugins\\cyber_engine_tweaks\\mods\\AppearanceMenuMod\\",
        "installSteps": [
          "1. 将 AppearanceMenuMod 文件夹放入 CET 的 mods 目录下；",
          "2. 游戏中按 CET 呼出键即可在顶部看到 AMM 导演窗口。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/790",
        "version": "2.18.0",
        "downloads": "5.7M",
        "endorsements": "61.0K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "equipment-ex",
        "title": "Equipment-EX",
        "author": "psiberx and DJ_Kovrik",
        "category": "穿搭衣柜扩展 (Wardrobe Overhaul)",
        "desc": "扩展装备穿搭系统，提供更多分类穿搭槽位（如内衣、外套、战术背心、项链、耳饰、腰带、枪套等），可叠穿多件装备而外观互不覆盖。",
        "dependencies": [
          "ArchiveXL",
          "TweakXL",
          "RED4ext"
        ],
        "installPath": "Cyberpunk 2077\\r6\\scripts\\EquipmentEX\\",
        "installSteps": [
          "1. 将 r6 文件夹覆盖至游戏根目录；",
          "2. 打开任意公寓的衣柜即可使用新的穿搭界面。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/6945",
        "version": "1.3.1",
        "downloads": "6.8M",
        "endorsements": "57.6K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "let-there-be-flight",
        "title": "Let There Be Flight",
        "author": "Jack Humbert",
        "category": "飞行载具 (Vehicles)",
        "desc": "为载具添加可配置的飞行系统，车轮折叠并喷射推进特效，可通过按键切换至飞行形态。",
        "dependencies": [
          "RED4ext",
          "Cyber Engine Tweaks"
        ],
        "installPath": "Cyberpunk 2077\\red4ext\\plugins\\let_there_be_flight\\",
        "installSteps": [
          "1. 解压放入游戏根目录；",
          "2. 驾驶载具时长按 E 键切换至飞行形态，用方向键/摇杆或键鼠控制飞行。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/5208",
        "version": "0.3.20",
        "downloads": "1.0M",
        "endorsements": "17.9K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "codeware",
        "title": "Codeware",
        "author": "psiberx",
        "category": "核心前置 (Core Library)",
        "desc": "为现代复杂模组提供底层 C++ API 扩展，支持动态 UI 绘制、世界事件监听与快捷键绑定。",
        "dependencies": [
          "RED4ext"
        ],
        "installPath": "Cyberpunk 2077\\red4ext\\plugins\\Codeware\\",
        "installSteps": [
          "1. 将 red4ext 文件夹直接复制放入游戏根目录；",
          "2. 保持与最新游戏版本一致即可。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/cyberpunk2077/mods/7780",
        "version": "1.21.4",
        "downloads": "11.9M",
        "endorsements": "109.7K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1091500,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/cyberpunk-2077-trainer-16095388215/",
      "version": "v1.03-v2.5+",
      "optionsCount": 46,
      "lastUpdated": "2026-10-28",
      "platforms": [
        "Steam",
        "Epic Games Store",
        "GOG",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限物品/弹药 (Infinite Items/Ammo)"
            },
            {
              "key": "Num 5",
              "action": "治疗物品无冷却 (Healing Items No Cooldown)"
            },
            {
              "key": "Num 6",
              "action": "手雷无冷却 (Grenades No Cooldown)"
            },
            {
              "key": "Num *",
              "action": "投射物发射系统无冷却 (Projectile Launch System No Cooldown)"
            },
            {
              "key": "Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 8",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 9",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Num –",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "技能经验/进度满值 (Max Skill XP/Progression)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "技能经验倍率 (Skill XP Multiplier)"
            },
            {
              "key": "Shift+F1",
              "action": "Edit Headhunter Skill Level"
            },
            {
              "key": "Shift+F2",
              "action": "Edit Netrunner Skill Level"
            },
            {
              "key": "Shift+F3",
              "action": "Edit Shinobi Skill Level"
            },
            {
              "key": "Shift+F4",
              "action": "Edit Solo Skill Level"
            },
            {
              "key": "Shift+F5",
              "action": "Edit Engineer Skill Level"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Alt+Num 1",
              "action": "无限 RAM (Infinite RAM)"
            },
            {
              "key": "Alt+Num 3",
              "action": "无限零件 (Infinite Components)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无限快速破解零件 (Infinite Quickhack Components)"
            },
            {
              "key": "Alt+Num 5",
              "action": "修改最大负重 (Edit Max Carrying Weight)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite XP)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "经验倍率 (XP Multiplier)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限街头声望 (Infinite Street Cred)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "街头声望倍率 (Street Cred Multiplier)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "修改属性点 (Edit Attribute Points)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "修改天赋点 (Edit Perk Points)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "修改遗物点 (Edit Relic Points)"
            },
            {
              "key": "Alt+Num 9",
              "action": "修改玩家等级 (Edit Player Level)"
            },
            {
              "key": "Alt+Num 0",
              "action": "修改街头声望等级 (Edit Street Cred Level)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num +",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 2",
              "action": "冻结破解协议计时器 (Freeze Breach Protocol Timer)"
            },
            {
              "key": "Alt+Num 6",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Alt+Num 7",
              "action": "超级跳跃 (Super Jump)"
            },
            {
              "key": "Alt+Num 8",
              "action": "无限二段跳 (Infinite Double Jumps (Reinforced Tendons))"
            },
            {
              "key": "Alt+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Alt+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Shift+PageUp",
              "action": "开启飞行模式 (Enable Fly Mode)"
            },
            {
              "key": "Shift+Num +",
              "action": "设置飞行高度 (Set Fly Height)"
            },
            {
              "key": "Shift+Num –",
              "action": "设置飞行速度 (Set Fly Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num .",
              "action": "无视义体容量 (Ignore Cyberware Capacity)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "latestPatch": "Patch 2.13 & 往日之影 (Steam/Epic/GOG 全版本兼容)",
    "verifiedPatch": "2.13（未实测）",
    "radarSecretCode": "老L单机888",
    "pitfallNote": {
      "title": "老L避坑笔记 (赛博朋克2077 v2.13)",
      "tips": [
        "【CET热键防呆】：首次进入游戏按 ~ 键（或你自己绑定的键）没反应，可以先切换到英文输入法（Caps Lock 关闭）试试；CET 官方安装要求游戏开在无边框窗口模式下运行，独占全屏模式下可能呼不出来。"
      ]
    },
    "scenarioBundles": [],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】赛博朋克2077 CET 呼出键设置\necho ========================================================\necho   【老L·单机避坑局】赛博朋克2077 CET 呼出键设置脚本\necho   把 CET 的呼出键写成 ~ 键；改之前把原 bindings.json 另存为 .bak\necho ========================================================\necho.\n\nset \"CET_DIR=bin\\x64\\plugins\\cyber_engine_tweaks\"\nset \"BIND_FILE=%CET_DIR%\\bindings.json\"\n\nif not exist \"bin\\x64\\Cyberpunk2077.exe\" (\n    echo [!] 当前目录下没有 bin\\x64\\Cyberpunk2077.exe，脚本什么都没改。\n    echo     请把本脚本放到《赛博朋克2077》游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\nif not exist \"%CET_DIR%\" (\n    echo [i] 没找到 %CET_DIR%，CET 可能还没装；先把这个目录建好。\n    mkdir \"%CET_DIR%\"\n)\n\nif exist \"%BIND_FILE%\" (\n    copy /y \"%BIND_FILE%\" \"%BIND_FILE%.bak\" >nul\n    echo [+] 原来的 bindings.json 已另存为 bindings.json.bak\n)\n\necho {\"cet\": {\"overlay_key\": 54043195528445952}}>\"%BIND_FILE%\"\necho [+] 已写入 %BIND_FILE%：CET 呼出键 = ~ 键\necho     按 CET 源码里的格式写的，没在游戏里试过；原文件里其它 Mod 的按键会被清掉，要用就从 .bak 拷回来。\necho.\necho ========================================================\necho  [i] 还要你自己确认：bin\\x64 下已经放好 CET 的文件。\necho      进游戏按 ~ 没反应：删掉 bindings.json 再启动，CET 会弹窗让你重新绑键。\necho      脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "It’s All About You! — Cyberpunk: Edgerunners 2: The Next Edgerunners Legend",
    "steamBuildId": "26161058",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-10-23（build 26161058），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先别急着进，等 CET、RED4ext 等核心 Mod 出适配新版本的更新再玩。",
    "lastUpdated": "2026-10-25",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-10-23T13:33:24Z",
    "radarFramework": {
      "name": "Cyber Engine Tweaks / RED4ext",
      "url": "https://github.com/maximegmd/CyberEngineTweaks"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先别急着进，等 CET、RED4ext 等核心 Mod 出适配新版本的更新再玩。",
      "en": "After a game update, wait for Cyber Engine Tweaks, RED4ext and other core mods to update before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852989830"
  },
  {
    "id": "black-myth-wukong",
    "rank": 2,
    "title": "Black Myth: Wukong",
    "titles": {
      "en": "Black Myth: Wukong",
      "zh-CN": "黑神话：悟空",
      "zh-TW": "黑神話：悟空",
      "ja": "黒神話：悟空",
      "ko": "검은 신화: 오공",
      "ru": "Black Myth: Wukong",
      "de": "Black Myth: Wukong",
      "es": "Black Myth: Wukong"
    },
    "aliases": [
      "黑猴",
      "黑神话",
      "黑神话悟空",
      "悟空",
      "wukong"
    ],
    "developer": "Game Science (游戏科学)",
    "releaseYear": 2024,
    "genre": "Action RPG / Soulslike",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "F10 键 或 ~ 键 (需装载 UE4SS 调试插件)",
    "consoleEnableGuide": {
      "zh-CN": "1. 【前置依赖】将 RE-UE4SS 解压放入游戏安装目录 `b1\\Binaries\\Win64\\` 文件夹下；\n2. 【启动验证】读档进入游戏后按 F10 键呼出 UE4SS 自带的调试控制台，输入 stat fps，能看到帧数计数器就说明 UE4SS 已经在正常工作；\n3. 【WukongGM 道具/神兵/精魄】将 WukongGM 解压到 `b1\\Binaries\\Win64\\ue4ss\\Mods\\`（解压后会多出 ue4ss\\Mods\\WukongGM\\），用记事本打开其中的 items.txt 或 commands.txt，把想要的数量改好并保存为 ANSI 编码（Notepad 默认的 UTF-8 会带隐藏 BOM，导致第一条指令读不到），读档进入游戏后按 F7 键，游戏会调用自带的 GM 函数 BGUFunctionLibraryManaged:RunScriptGM 把改好的内容写进背包；两个文件每次按 F7 都会重新读取，不用重启游戏；数值改回 0 可以避免重复按 F7 时被重复加物品；游戏或 Mod 更新后可能失效。",
      "en": "1. Prerequisite: extract RE-UE4SS into the game's `b1\\Binaries\\Win64\\` folder.\n2. Verify it works: load into the game and press F10 to open UE4SS's built-in console, then type `stat fps` — if a frame counter appears, UE4SS is running correctly.\n3. Items/weapons/spells via WukongGM: extract WukongGM into `b1\\Binaries\\Win64\\ue4ss\\Mods\\` (you should end up with `ue4ss\\Mods\\WukongGM\\`); open its items.txt or commands.txt in Notepad, edit the quantities you want and save as ANSI encoding (Notepad's default UTF-8 adds a hidden BOM that breaks the first command). Load into the game and press F7 — the game calls its own built-in GM function, BGUFunctionLibraryManaged:RunScriptGM, to write the edited values into your inventory. Both files are re-read every time you press F7, so you don't need to restart the game; set a value back to 0 to stop it from being re-added on the next press. May break after a game or mod update."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "b1\\Content\\Paks\\~mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Mana (无限法力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Focus (无限专注)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Gourd Usage (葫芦无限使用)"
      },
      {
        "key": "Num 7",
        "action": "Instant Spell Cooldown (法术瞬间冷却)"
      },
      {
        "key": "Num 8",
        "action": "Instant Transform Cooldown (变身瞬间冷却)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "5.2M",
      "totalMods": "963",
      "checkedAt": "2026-11-20",
      "nexusDomain": "blackmythwukong"
    },
    "consoleCategories": [
      {
        "category": "📊 性能监控 (Performance Monitoring)",
        "commands": [
          {
            "id": "bmw_stat_fps",
            "name": {
              "zh-CN": "实时显示当前运行帧率 (FPS 监控)",
              "en": "Show FPS Overlay"
            },
            "syntax_type": "ue_console",
            "code": "stat fps",
            "desc": "在屏幕右上角实时显示渲染帧率与每帧毫秒延迟，随时掌控性能波动情况。",
            "framework_required": "UE4SS",
            "source": "https://www.nexusmods.com/blackmythwukong/mods/1506"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "ue4ss-wukong",
        "title": "RE-UE4SS - Mod Loader - Debug Tool - Pak Mod Enabler",
        "author": "RE-UE4SS",
        "category": "核心框架 (Framework)",
        "desc": "黑神话悟空专属 UE5 注入器，支持实时热键控制台与 Lua 逻辑模组挂载。",
        "dependencies": [
          "None"
        ],
        "installPath": "b1\\Binaries\\Win64\\",
        "installSteps": [
          "1. 将压缩包解压直接放入 b1\\Binaries\\Win64 文件夹；",
          "2. 游戏启动后按 F10 即可呼出全能控制台。"
        ],
        "isDirect": true,
        "nexusUrl": "https://www.nexusmods.com/blackmythwukong/mods/19",
        "version": "1.3",
        "downloads": "502.1K",
        "endorsements": "6.1K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/UE4SS-RE/RE-UE4SS/releases/download/v3.0.1/UE4SS_v3.0.1.zip",
        "downloadFilename": "UE4SS_v3.0.1.zip"
      },
      {
        "id": "wukong-gm",
        "title": "WukongGM Commands too unlock all items armor will and exp",
        "author": "LazyYoru",
        "category": "实用工具 (Utility)",
        "desc": "利用游戏自身导出的 BGUFunctionLibraryManaged 函数库，通过热键执行原生指令；游戏更新后可能需要等待作者适配。",
        "dependencies": [
          "UE4SS"
        ],
        "installPath": "b1\\Binaries\\Win64\\ue4ss\\Mods\\WukongGM\\",
        "installSteps": [
          "1. 确保已安装好 RE-UE4SS 基础框架；",
          "2. 将 WukongGM 文件夹解压直接放入 b1\\Binaries\\Win64\\ue4ss\\Mods\\ 目录下；",
          "3. 进入游戏存档后，随时按下键盘 F7 键即可执行 commands.txt / items.txt 内的作弊指令。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/blackmythwukong/mods/1506",
        "version": "1.2",
        "downloads": "1.6K",
        "endorsements": "7",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "enhanced-wukong-visuals",
        "title": "Enhanced Wukong Visuals",
        "author": "FrancisLouis",
        "category": "视觉增强 (Visuals)",
        "desc": "优化黑神话全景光线追踪反射，去除画面雾蒙蒙的涂抹感，使齐天大圣毛发与金箍棒金属质感更加逼真锋利。",
        "dependencies": [
          "None"
        ],
        "installPath": "b1\\Content\\Paks\\~mods\\",
        "installSteps": [
          "1. 在游戏安装目录 b1\\Content\\Paks 下新建名为 ~mods 的文件夹；",
          "2. 将 EnhancedVisuals.pak 放入 ~mods 目录中启动游戏即可。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/blackmythwukong/mods/1",
        "version": "1.01",
        "downloads": "52.2K",
        "endorsements": "608",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 2358720,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/black-myth-wukong-trainer/",
      "version": "v1.0-v1.0.20+",
      "optionsCount": 44,
      "lastUpdated": "2025-10-17",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限法力 (Infinite Mana)"
            },
            {
              "key": "Num 4",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 5",
              "action": "无限专注 (Infinite Focus)"
            },
            {
              "key": "Num 7",
              "action": "法术瞬间冷却 (Instant Spell Cooldown)"
            },
            {
              "key": "Num 8",
              "action": "变身瞬间冷却 (Instant Transform Cooldown)"
            },
            {
              "key": "Num 0",
              "action": "无限精魄能量 (Infinite Spirit Energy)"
            },
            {
              "key": "Num .",
              "action": "无限法宝能量 (Infinite Vessel Energy)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "耐力消耗率 (Stamina Consumption Rate)"
            },
            {
              "key": "Shift+F1",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Shift+F2",
              "action": "修改最大法力 (Edit Max Mana)"
            },
            {
              "key": "Shift+F3",
              "action": "修改最大耐力 (Edit Max Stamina)"
            },
            {
              "key": "Shift+F5",
              "action": "修改防御 (Edit Defense)"
            },
            {
              "key": "Shift+F6",
              "action": "修改耐力恢复速率 (Edit Stamina Recovery Rate)"
            },
            {
              "key": "Shift+F8",
              "action": "提高暴击伤害 (Increase Critical Hit Damage)"
            },
            {
              "key": "Shift+F9",
              "action": "修改伤害加成 (Edit Damage Bonus)"
            },
            {
              "key": "Shift+F10",
              "action": "修改伤害减免 (Edit Damage Reduction)"
            },
            {
              "key": "Ctrl+F3",
              "action": "Edit Poison Resistance"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 2",
              "action": "修改点选物品数量 (Edit Clicked Item Amount)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num /",
              "action": "免疫负面状态 (Prevent Negative Status)"
            },
            {
              "key": "Ctrl+Num *",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "修改遗物点 (Edit Relic Points)"
            },
            {
              "key": "Alt+Num 3",
              "action": "提高经验 (Increase Exp)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 5",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 5",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Alt+Num 6",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Alt+Num 7",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "葫芦无限使用 (Infinite Gourd Usage)"
            },
            {
              "key": "Num 9",
              "action": "变身无限持续 (Infinite Transform Duration)"
            },
            {
              "key": "Num +",
              "action": "暴击率满值 (Max Critical Hit Chance)"
            },
            {
              "key": "Num –",
              "action": "韧性满值 (Max Poise)"
            },
            {
              "key": "Ctrl+Num /",
              "action": "Will Multiplier"
            },
            {
              "key": "Ctrl+Num –",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Will"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Sparks"
            },
            {
              "key": "Shift+F4",
              "action": "修改攻击力 (Edit Attack)"
            },
            {
              "key": "Shift+F7",
              "action": "修改暴击率 (Edit Critical Hit Chance)"
            },
            {
              "key": "Ctrl+F1",
              "action": "Edit Chill Resistance"
            },
            {
              "key": "Ctrl+F2",
              "action": "Edit Burn Resistance"
            },
            {
              "key": "Ctrl+F4",
              "action": "Edit Shock Resistance"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.0.10.15610（未实测）",
    "radarSecretCode": "老L单机888",
    "pitfallNote": {
      "title": "老L避坑笔记 (黑神话：悟空)",
      "tips": [
        "【UE4SS 前置】：UE4SS 去它的 GitHub 发布页下载。本站的 .bat 会把 mods.txt 里的 ConsoleEnablerMod 从 0 改成 1（改之前会另存 mods.txt.bak）；如果 mods.txt 里没有这一行，要自己手动加一行。"
      ]
    },
    "scenarioBundles": [],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】黑神话悟空 UE4SS 控制台开关\necho ========================================================\necho   【老L·单机避坑局】黑神话悟空 UE4SS 控制台开关脚本\necho   把 mods.txt 里的 ConsoleEnablerMod 改成 1；改之前另存 mods.txt.bak\necho ========================================================\necho.\n\nset \"WIN64=b1\\Binaries\\Win64\"\n\nif not exist \"b1\\Binaries\\Win64\" (\n    echo [!] 当前目录下没有 b1\\Binaries\\Win64，脚本什么都没改。\n    echo     请把本脚本放到《黑神话：悟空》游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\nset \"MODS_TXT=\"\nif exist \"%WIN64%\\ue4ss\\Mods\\mods.txt\" set \"MODS_TXT=%WIN64%\\ue4ss\\Mods\\mods.txt\"\nif not defined MODS_TXT if exist \"%WIN64%\\Mods\\mods.txt\" set \"MODS_TXT=%WIN64%\\Mods\\mods.txt\"\n\nif not defined MODS_TXT (\n    echo [!] %WIN64%\\ue4ss\\Mods\\ 和 %WIN64%\\Mods\\ 下都没有 mods.txt，脚本什么都没改。\n    echo     请先把 UE4SS 解压到 %WIN64%\\ 再运行本脚本。\n    echo.\n    pause\n    exit /b\n)\n\ncopy /y \"%MODS_TXT%\" \"%MODS_TXT%.bak\" >nul\necho [+] 已另存 %MODS_TXT%.bak\npowershell -NoProfile -Command \"(Get-Content '%MODS_TXT%') -replace 'ConsoleEnablerMod\\s*:\\s*0', 'ConsoleEnablerMod : 1' | Set-Content '%MODS_TXT%'\"\n\nfindstr /r /i /c:\"ConsoleEnablerMod *: *1\" \"%MODS_TXT%\" >nul\nif errorlevel 1 (\n    echo [!] %MODS_TXT% 里没有 ConsoleEnablerMod 这一行。\n    echo     请用记事本打开它，自己加一行：ConsoleEnablerMod : 1\n) else (\n    echo [+] %MODS_TXT% 里 ConsoleEnablerMod 现在是 1。\n)\n\necho.\necho ========================================================\necho  [i] 进游戏按 F10 试试控制台。\necho      脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Black Myth: Wukong — 30% Off Coming Soon",
    "steamBuildId": "21393610",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-01-14（build 21393610），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "lastUpdated": "2026-10-26",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-01-14T07:57:07Z",
    "radarFramework": null,
    "radarAdvice": null,
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314337994"
  },
  {
    "id": "witcher-3",
    "rank": 3,
    "title": "The Witcher 3: Wild Hunt - Complete Edition (Next-Gen)",
    "titles": {
      "en": "The Witcher 3: Wild Hunt - Complete Edition (Next-Gen)",
      "zh-CN": "巫师 3：狂猎 (次世代版 / 完全版)",
      "zh-TW": "巫師 3：狂獵 (次世代重製版 / 完全版)",
      "ja": "ウィッチャー3 ワイルドハント コンプリートエディション (次世代機版)",
      "ko": "더 위쳐 3: 와일드 헌트 - 컴플리트 에디션 (차세대 리마스터)",
      "ru": "Ведьмак 3: Дикая Охота — Полное издание (Next-Gen)",
      "de": "The Witcher 3: Wild Hunt - Complete Edition (Next-Gen)",
      "es": "The Witcher 3: Wild Hunt - Edición Completa (Next-Gen)"
    },
    "aliases": [
      "巫师3",
      "巫师",
      "白狼",
      "witcher",
      "witcher3"
    ],
    "developer": "CD PROJEKT RED",
    "releaseYear": 2015,
    "genre": "Open World RPG",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (波浪键) 或 @ 键 (次世代原生 ini 开启，免 DLL 注入)",
    "consoleEnableGuide": {
      "zh-CN": "1. 【原生免 Mod 开启控制台】在《巫师3 次世代版 / 完全版》安装根目录进入 bin\\config\\base\\ 文件夹，用记事本打开 general.ini；\n2. 【追加调试参数】在文件末尾 [General] 区块最下方另起一行，添加 DBGConsoleOn=true 并保存退出；\n3. 【呼出与执行】启动游戏（次世代默认 DX12 版本路径为 bin\\x64_dx12\\witcher3.exe），在任何战役关卡按下键盘 ~ (波浪键) 或 @ 键即可弹出顶部控制台，输入下方代码回车直接生效。\n4. 【次世代版 / 完全版原生特色提示】本版本已内置原生「拍照模式」(在游戏中随时按 U 键呼出，支持景深、自由机位与滤镜)、「法印快捷施法」(游戏设置-游戏性中开启，无需呼出法印轮盘)、「自动涂抹剑油」(游戏设置中开启，无需额外Mod)，并全面支持官方 REDkit 编辑器与 Steam 创意工坊。",
      "en": "1. Navigate to 'The Witcher 3\\bin\\config\\base\\', open general.ini in Notepad.\n2. Add 'DBGConsoleOn=true' under [General] and save.\n3. Launch game (DX12 executable is in bin\\x64_dx12\\witcher3.exe), press ~ or @ in-game to open console.\n4. Next-Gen features: Built-in Photo Mode (press U), Quick Sign Casting (in Gameplay settings), Auto-apply Oils, and official REDkit mod editor / Steam Workshop support."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "上帝模式 (God Mode)",
          "en": "God Mode"
        },
        "command": "god",
        "desc": "开启后杰洛特免疫伤害，生命值与昆恩法印锁定，不会受到物理与法术伤害。",
        "source": "https://commands.gg/witcher3/god"
      },
      {
        "name": {
          "zh-CN": "增加金币 (100,000 克朗)",
          "en": "Add 100,000 Crowns"
        },
        "command": "addmoney(100000)",
        "desc": "增加 100,000 克朗，可用于购买宗师级装备材料或陶森特庄园升级等花费较高的内容。",
        "source": "https://commands.gg/witcher3/addmoney"
      },
      {
        "name": {
          "zh-CN": "开始一局昆特牌对局",
          "en": "Add All Gwent Cards"
        },
        "command": "secretgwint",
        "desc": "立即开始一局与 AI 对战的昆特牌比赛；不会直接把全部卡牌加入牌库。",
        "source": "https://commands.gg/witcher3/secretgwint"
      },
      {
        "name": {
          "zh-CN": "直接获得湖中之剑 (血与酒成长型银剑)",
          "en": "Add Aerondight Sword"
        },
        "command": "additem('Aerondight EP2')",
        "desc": "获得会随战斗表现持续强化基础伤害的银剑（Aerondight）。",
        "source": "https://witcher.fandom.com/wiki/Aerondight"
      },
      {
        "name": {
          "zh-CN": "大地图点亮全部快速旅行路标",
          "en": "Show All Fast Travel"
        },
        "command": "ShowAllFT(1)",
        "desc": "瞬间解锁白果园、威伦、诺维格瑞、群岛与陶森特的全部快速旅行路标。",
        "source": "https://commands.gg/witcher3/showallft"
      },
      {
        "name": {
          "zh-CN": "获取大超同款宗师级遗忘狼防具 (次世代版 / 完全版特供)",
          "en": "Add Netflix Wolven Armor"
        },
        "command": "additem('Netflix Armor 2')",
        "desc": "直接注入亨利·卡维尔网飞剧版同款纯黑宗师级遗弃狼战甲。",
        "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_armor"
      }
    ],
    "hasMods": true,
    "modInstallPath": "The Witcher 3\\Mods\\ (次世代 DX12 主程序位于 bin\\x64_dx12\\witcher3.exe)",
    "mustHaveMods": [
      {
        "name": "The Witcher 3 HD Reworked Project NextGen Edition",
        "category": "Graphics",
        "desc": "4K 材质画质增强重制包。",
        "url": "https://www.nexusmods.com/witcher3/mods/9963"
      },
      {
        "name": "Fast Travel From Anywhere",
        "category": "QoL",
        "desc": "无需跑回路标，随时随地开启世界地图传送",
        "url": "https://www.nexusmods.com/witcher3/mods/7157"
      },
      {
        "name": "No Fall Damage (CLASSIC)",
        "category": "QoL",
        "desc": "移除杰洛特哪怕跳一小格也摔死的设定",
        "url": "https://www.nexusmods.com/witcher3/mods/352"
      },
      {
        "name": "Over 9000 - Weight limit mod",
        "category": "QoL",
        "desc": "背包负重上限提升至 9000，狂捡垃圾不超重",
        "url": "https://www.nexusmods.com/witcher3/mods/3"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Adrenaline (无限肾上腺素)"
      },
      {
        "key": "Num 4",
        "action": "Zero Toxicity (零毒性)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Horse Stamina (无限马匹耐力)"
      },
      {
        "key": "Num 7",
        "action": "Minimize Horse Fear Level"
      },
      {
        "key": "Num 8",
        "action": "Drain Enemies Stamina (清空敌人耐力)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "224.4M",
      "totalMods": "10,991",
      "checkedAt": "2026-11-20",
      "nexusDomain": "witcher3"
    },
    "consoleCategories": [
      {
        "category": "👑 核心上帝模式与主角机体掌控 (God Mode & Invincibility)",
        "commands": [
          {
            "id": "w3_god",
            "name": {
              "zh-CN": "上帝模式",
              "en": "God Mode"
            },
            "syntax_type": "redengine_cmd",
            "code": "god",
            "desc": "开启后杰洛特免疫伤害：生命值和昆恩法印护盾锁定，不会被怪物攻击、挥砍、中毒、摔落或狂猎霜冻击破；再次输入指令可关闭。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/god"
          },
          {
            "id": "w3_likeaboss",
            "name": {
              "zh-CN": "像大Boss一样战斗 (每次攻击造成敌方最大生命值40%伤害)",
              "en": "Like a Boss Mode"
            },
            "syntax_type": "redengine_cmd",
            "code": "likeaboss",
            "desc": "开启后(可再次输入关闭)，杰洛特对敌人造成的每次攻击伤害变为该敌人最大生命值的40%；该效果不会降低杰洛特自身受到的伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/likeaboss"
          },
          {
            "id": "w3_healme",
            "name": {
              "zh-CN": "瞬间全状态恢复满血",
              "en": "Heal to Full"
            },
            "syntax_type": "redengine_cmd",
            "code": "healme",
            "desc": "立即将杰洛特的生命值回满。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/healme"
          },
          {
            "id": "w3_killall",
            "name": {
              "zh-CN": "清除视野内敌人",
              "en": "Kill All Enemies"
            },
            "syntax_type": "redengine_cmd",
            "code": "killall",
            "desc": "清除当前战斗视野范围内的敌人，包括妖灵、狂猎士兵、孽鬼与部分 Boss。",
            "framework_required": "None (Native Console)",
            "source": "https://web.archive.org/web/20260518032436/https://primagames.com/tips/witcher-3-next-gen-console-commands-full-list-of-cheats"
          },
          {
            "id": "w3_witchcraft",
            "name": {
              "zh-CN": "添加全部道具各 1 份",
              "en": "Witchcraft All Items"
            },
            "syntax_type": "redengine_cmd",
            "code": "witchcraft",
            "desc": "将游戏中武器、防具、原料、图纸等物品各添加 1 份到背包（执行时可能有短暂卡顿，背包负重会明显增加）。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/witchcraft"
          }
        ]
      },
      {
        "category": "🎯 角色等级、经验值与全技能洗点 (Levels, XP & Skill Tree)",
        "commands": [
          {
            "id": "w3_setlevel_100",
            "name": {
              "zh-CN": "角色等级直接设为 100 级",
              "en": "Set Level 100"
            },
            "syntax_type": "redengine_cmd",
            "code": "setlevel(100)",
            "desc": "将杰洛特的等级直接设为 100 级（游戏等级上限），满足陶森特与石之心部分装备的等级需求。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/setlevel"
          },
          {
            "id": "w3_levelup",
            "name": {
              "zh-CN": "角色等级提升 1 级",
              "en": "Level Up"
            },
            "syntax_type": "redengine_cmd",
            "code": "levelup",
            "desc": "让杰洛特立即升 1 级并获得相应的属性与能力点。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/levelup"
          },
          {
            "id": "w3_addexp_10000",
            "name": {
              "zh-CN": "增加 10,000 点人物经验值",
              "en": "Add 10,000 XP"
            },
            "syntax_type": "redengine_cmd",
            "code": "addexp(10000)",
            "desc": "注入 10000 点战斗与任务经验值，按游戏原本曲线稳定升级。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addexp"
          },
          {
            "id": "w3_addskillpoints_50",
            "name": {
              "zh-CN": "获得 50 点技能点",
              "en": "Add 50 Skill Points"
            },
            "syntax_type": "redengine_cmd",
            "code": "addskillpoints(50)",
            "desc": "直接增加 50 点未分配的技能点，可用于点出战斗、法印、炼金与突变分支中的更多技能。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addskillpoints"
          },
          {
            "id": "w3_addskillpoints_10",
            "name": {
              "zh-CN": "获得 10 点技能点数",
              "en": "Add 10 Skill Points"
            },
            "syntax_type": "redengine_cmd",
            "code": "addskillpoints(10)",
            "desc": "小幅增加 10 点能力点数，满足某个专精支线的快速加点需求。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addskillpoints"
          },
          {
            "id": "w3_cleardevelop",
            "name": {
              "zh-CN": "完全重置角色 (清空等级、背包与装备，重置为1级)",
              "en": "Reset Character Completely"
            },
            "syntax_type": "redengine_cmd",
            "code": "cleardevelop",
            "desc": "将杰洛特的等级重置为1级，并清空背包物品与已装备的所有装备，重新给予新手初始装备；这不是单纯的洗点。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/cleardevelop"
          },
          {
            "id": "w3_learnskill_swordsmanship",
            "name": {
              "zh-CN": "直接解锁剑术大师技能",
              "en": "Learn Sword Mastery"
            },
            "syntax_type": "redengine_cmd",
            "code": "learnskill('sword_s1')",
            "desc": "直接学会并解锁剑术第一阶核心被动技能。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/skills"
          }
        ]
      },
      {
        "category": "💰 金币、负重上限与大突变诱发物 (Crowns, Weight & Greater Mutagens)",
        "commands": [
          {
            "id": "w3_addmoney_100k",
            "name": {
              "zh-CN": "增加 100,000 克朗金币",
              "en": "Add 100,000 Crowns"
            },
            "syntax_type": "redengine_cmd",
            "code": "addmoney(100000)",
            "desc": "增加 100,000 克朗，可用于购买宗师级装备材料或陶森特庄园升级等花费较高的内容。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addmoney"
          },
          {
            "id": "w3_addmoney_10k",
            "name": {
              "zh-CN": "增加 10,000 克朗金币",
              "en": "Add 10,000 Crowns"
            },
            "syntax_type": "redengine_cmd",
            "code": "addmoney(10000)",
            "desc": "增加 10000 克朗，用于日常补给魔药与修理装备。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addmoney"
          },
          {
            "id": "w3_removemoney_50k",
            "name": {
              "zh-CN": "扣除 50,000 克朗金币 (还清债务/降低难度)",
              "en": "Remove 50,000 Crowns"
            },
            "syntax_type": "redengine_cmd",
            "code": "removemoney(50000)",
            "desc": "清减多余资产，体验身无分文的底层猎魔人真实流浪生活。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/removemoney"
          },
          {
            "id": "w3_mutagen_red_greater",
            "name": {
              "zh-CN": "大红突变诱发物 x10",
              "en": "Greater Red Mutagen x10"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Greater mutagen red', 10)",
            "desc": "可镶嵌到红色技能格中，每镶嵌一个使相关攻击力提升 10%（最多叠加到 +40%）；也可用于合成对应的突变煎药。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/greater-mutagen-red"
          },
          {
            "id": "w3_mutagen_blue_greater",
            "name": {
              "zh-CN": "大蓝突变诱发物 x10",
              "en": "Greater Blue Mutagen x10"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Greater mutagen blue', 10)",
            "desc": "可镶嵌到蓝色技能格中，每镶嵌一个使法印强度提升 10%（最多叠加到 +40%）；也可用于合成对应的突变煎药。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/greater-mutagen-blue"
          },
          {
            "id": "w3_mutagen_green_greater",
            "name": {
              "zh-CN": "大绿突变诱发物 x10",
              "en": "Greater Green Mutagen x10"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Greater mutagen green', 10)",
            "desc": "可镶嵌到绿色技能格中，每镶嵌一个使最大生命值提升 150 点（最多叠加到 +600）；也可用于合成对应的突变煎药。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/greater-mutagen-green"
          },
          {
            "id": "w3_horse_bag_3",
            "name": {
              "zh-CN": "陶森特马鞍袋 (最高等级)",
              "en": "Beauclair Saddlebags (Max Capacity)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Horse Bag 3')",
            "desc": "获得陶森特马鞍袋，提升杰洛特的背包负重上限；是该类马鞍袋中的最高等级。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/horse-bag-3"
          }
        ]
      },
      {
        "category": "🌟 次世代版 / 完全版专属装备与网飞联动 (Next-Gen Remaster Exclusives & Netflix Rewards)",
        "commands": [
          {
            "id": "w3_white_tiger_armor",
            "name": {
              "zh-CN": "西境白虎盔甲 (次世代中文配音特供中国风战甲)",
              "en": "White Tiger Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Tiger Armor')",
            "desc": "CDPR 为次世代版 / 完全版中文语音实装专属打造的提尔格里希白虎甲胄，绣有金丝盘龙与猛虎纹样，防御力与抗性出众。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/White_Tiger_of_the_West_armor"
          },
          {
            "id": "w3_white_tiger_boots",
            "name": {
              "zh-CN": "西境白虎靴子",
              "en": "White Tiger Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Tiger Boots')",
            "desc": "西境白虎套装护足，提供优秀的穿刺伤害抵抗与移动稳定性。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/White_Tiger_of_the_West_boots"
          },
          {
            "id": "w3_white_tiger_gloves",
            "name": {
              "zh-CN": "西境白虎手套",
              "en": "White Tiger Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Tiger Gloves')",
            "desc": "西境白虎套装护手，提升攻击速度与法印强度加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/White_Tiger_of_the_West_vambraces"
          },
          {
            "id": "w3_white_tiger_pants",
            "name": {
              "zh-CN": "西境白虎下装",
              "en": "White Tiger Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Tiger Pants')",
            "desc": "西境白虎战袍长裤，提供高额斩击抗性与活力恢复速度。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/White_Tiger_of_the_West_trousers"
          },
          {
            "id": "w3_white_tiger_steel_sword",
            "name": {
              "zh-CN": "九尾狐女钢剑 (西境白虎配套名刀)",
              "en": "Vixen Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Steel Vixen')",
            "desc": "刀身刻有青丘灵狐符文的东亚风格优雅佩剑，大幅提高暴击率与暴击伤害加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Nine-Tailed_Vixen_steel_sword"
          },
          {
            "id": "w3_white_tiger_silver_sword",
            "name": {
              "zh-CN": "九尾狐女银剑 (西境白虎配套银刃)",
              "en": "Vixen Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Silver Vixen')",
            "desc": "针对怪物魔兽的灵狐银剑，击中敌人时有极高概率附加流血与失衡效果。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Nine-Tailed_Vixen_silver_sword"
          },
          {
            "id": "w3_dol_blathanna_armor",
            "name": {
              "zh-CN": "多尔·布雷坦纳千花盔甲 (次世代特典精灵华服)",
              "en": "Dol Blathanna Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dol Blathanna Armor')",
            "desc": "来自百花谷精灵工匠精心编织的轻型锁子甲战袍，提供强大的毒素与魔法元素抗性。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Armor_of_a_Thousand_Flowers"
          },
          {
            "id": "w3_dol_blathanna_boots",
            "name": {
              "zh-CN": "多尔·布雷坦纳千花靴子",
              "en": "Dol Blathanna Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dol Blathanna Boots')",
            "desc": "百花谷轻便皮靴，无声潜行与翻滚体力消耗减少。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Boots_of_a_Thousand_Flowers"
          },
          {
            "id": "w3_dol_blathanna_gloves",
            "name": {
              "zh-CN": "多尔·布雷坦纳千花手套",
              "en": "Dol Blathanna Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dol Blathanna Gloves')",
            "desc": "百花谷刺客手套，赋予杰洛特更强劲的弓弩瞄准与挥剑精准度。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Gauntlets_of_a_Thousand_Flowers"
          },
          {
            "id": "w3_dol_blathanna_pants",
            "name": {
              "zh-CN": "多尔·布雷坦纳千花长裤",
              "en": "Dol Blathanna Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dol Blathanna Pants')",
            "desc": "多尔·布雷坦纳战裙下装，兼具高透气性与卓越的抗打击韧度。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Trousers_of_a_Thousand_Flowers"
          },
          {
            "id": "w3_dol_blathanna_steel_sword",
            "name": {
              "zh-CN": "千花钢剑 (百花之谷上古钢刃)",
              "en": "Thousand Flowers Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('NGP Dol Blathanna longsword')",
            "desc": "剑柄镶嵌花藤蓝宝石的精灵宝剑，极高概率削弱敌人士气并触发深度割伤。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Sword_of_a_Thousand_Flowers"
          },
          {
            "id": "w3_dol_blathanna_silver_sword",
            "name": {
              "zh-CN": "白女妖银剑 (百花之谷纯银之锋)",
              "en": "White Widow Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('NGP White Widow of Dol Blathanna')",
            "desc": "散发淡淡幽光的多尔·布雷坦纳银剑，对幽灵鬼魂生物有高额真实克制伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/White_Widow_of_the_Valley_of_Flowers"
          },
          {
            "id": "w3_netflix_armor_base",
            "name": {
              "zh-CN": "初阶遗忘狼学派胸甲 (网飞第一季同款)",
              "en": "Forgotten Wolven Armor (Base)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Armor')",
            "desc": "亨利·卡维尔主演《巫师》第一季经典的圆领黑皮猎魔人战甲外观，带有粗犷的铆钉绑带。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Forgotten_Wolven_armor"
          },
          {
            "id": "w3_netflix_steel_base",
            "name": {
              "zh-CN": "初阶遗忘狼学派钢剑",
              "en": "Forgotten Wolven Steel Sword (Base)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix steel sword')",
            "desc": "网飞剧版同款单手阔剑，剑首带有十字形狼头浮雕，兼顾斩击与刺击。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Forgotten_Wolven_steel_sword"
          },
          {
            "id": "w3_netflix_silver_base",
            "name": {
              "zh-CN": "初阶遗忘狼学派银剑",
              "en": "Forgotten Wolven Silver Sword (Base)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix silver sword')",
            "desc": "网飞剧版同款银剑，对恶魔之坑释放的赤红疫病怪物有特殊驱散伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Forgotten_Wolven_silver_sword"
          },
          {
            "id": "w3_netflix_armor_1",
            "name": {
              "zh-CN": "精制遗忘狼学派胸甲 (网飞进阶版)",
              "en": "Mastercrafted Forgotten Wolven Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Armor 1')",
            "desc": "经过陶森特级工匠强化的遗忘狼胸甲，肩部增加硬化钢片衬底与更密集的护心皮甲。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Mastercrafted_legendary_forgotten_Wolven_armor"
          },
          {
            "id": "w3_netflix_steel_1",
            "name": {
              "zh-CN": "精制遗忘狼学派钢剑",
              "en": "Mastercrafted Forgotten Wolven Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix steel sword 1')",
            "desc": "精制遗忘狼钢剑：+6% 法印强度、+9% 肾上腺素点获取、+15% 暴击伤害加成、+6% 暴击率、+5% 流血几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Forgotten_Wolven_steel_sword_-_mastercrafted"
          },
          {
            "id": "w3_netflix_silver_1",
            "name": {
              "zh-CN": "精制遗忘狼学派银剑",
              "en": "Mastercrafted Forgotten Wolven Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix silver sword 1')",
            "desc": "精制遗忘狼银剑：+9% 法印强度、+4% 肾上腺素点获取、+30% 暴击伤害加成、+13% 暴击率、+8% 流血几率、+6% 怪物经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Legendary_forgotten_Wolven_silver_sword_-_mastercrafted"
          },
          {
            "id": "w3_gwint_card_roach",
            "name": {
              "zh-CN": "次世代专属联动昆特牌：萝卜 (Roach)",
              "en": "Gwent Card: Roach (Next-Gen Exclusive)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_roach')",
            "desc": "次世代版 / 完全版新增的中立昆特牌，战力 3 点，为普通单位卡（非英雄卡），本身没有特殊技能。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Roach_(gwent_card)"
          }
        ]
      },
      {
        "category": "🐺 宗师级狼学派与宗师级遗弃狼套装 (Grandmaster & Forgotten Wolven Sets)",
        "commands": [
          {
            "id": "w3_gm_wolf_silver",
            "name": {
              "zh-CN": "宗师级狼学派银剑",
              "en": "Grandmaster Wolven Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf School silver sword 4')",
            "desc": "狼学派最高阶银剑，法印强度与暴击率全方位均衡提升。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-school-silver-sword-4"
          },
          {
            "id": "w3_gm_wolf_steel",
            "name": {
              "zh-CN": "宗师级狼学派钢剑",
              "en": "Grandmaster Wolven Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf School steel sword 4')",
            "desc": "狼学派宗师级钢剑：+11% 法印强度、+11% 肾上腺素点获取、+11% 暴击率、+11% 流血几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-school-steel-sword-4"
          },
          {
            "id": "w3_gm_wolf_armor",
            "name": {
              "zh-CN": "宗师级狼学派防具胸甲",
              "en": "Grandmaster Wolven Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf Armor 4')",
            "desc": "宗师级狼学派胸甲。次世代版套装特效：对流血目标造成的长剑伤害提升（按已穿戴套装件数叠加）；穿满 6 件后，肾上腺素点数会提升单个敌人可叠加的流血层数上限。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-armor-4"
          },
          {
            "id": "w3_gm_wolf_gloves",
            "name": {
              "zh-CN": "宗师级狼学派手套",
              "en": "Grandmaster Wolven Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf Gloves 4')",
            "desc": "宗师级狼学派手甲，提升攻击力与法印强度。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-gloves-4"
          },
          {
            "id": "w3_gm_wolf_pants",
            "name": {
              "zh-CN": "宗师级狼学派裤子",
              "en": "Grandmaster Wolven Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf Pants 4')",
            "desc": "宗师级狼学派下装，提供斩击、穿刺与怪物全方位防御。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-pants-4"
          },
          {
            "id": "w3_gm_wolf_boots",
            "name": {
              "zh-CN": "宗师级狼学派靴子",
              "en": "Grandmaster Wolven Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Wolf Boots 4')",
            "desc": "宗师级狼学派长靴，增强突进抗性与奔跑稳定性。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/wolf-boots-4"
          },
          {
            "id": "w3_netflix_silver_2",
            "name": {
              "zh-CN": "宗师级遗弃狼银剑 (网飞剧版同款外观)",
              "en": "Grandmaster Forgotten Wolven Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix silver sword 2')",
            "desc": "宗师级遗弃狼银剑：+10% 法印强度、+7% 肾上腺素点获取、+35% 暴击伤害加成、+15% 暴击率、+10% 流血几率、+10% 怪物经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_silver_sword"
          },
          {
            "id": "w3_netflix_steel_2",
            "name": {
              "zh-CN": "宗师级遗弃狼钢剑",
              "en": "Grandmaster Forgotten Wolven Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix steel sword 2')",
            "desc": "宗师级遗弃狼钢剑：+7% 法印强度、+10% 肾上腺素点获取、+20% 暴击伤害加成、+7% 暴击率、+5% 流血几率、+10% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_steel_sword"
          },
          {
            "id": "w3_netflix_armor_2",
            "name": {
              "zh-CN": "宗师级遗弃狼防具胸甲 (网飞剧版同款外观)",
              "en": "Grandmaster Forgotten Wolven Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Armor 2')",
            "desc": "宗师级遗弃狼胸甲：+20% 攻击力、+20% 肾上腺素点获取，以及穿刺、斩击、怪物与元素伤害抗性加成。次世代套装特效：3 件时提升药水持续时间（每件 +7%）；6 件时，受亚登影响的敌人被阿尔德法印击中会额外受到 10% 伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_armor"
          },
          {
            "id": "w3_netflix_gloves_2",
            "name": {
              "zh-CN": "宗师级遗弃狼手套",
              "en": "Grandmaster Forgotten Wolven Gauntlets"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Gloves 2')",
            "desc": "宗师级遗弃狼护手：+12% 阿尔德法印强度，以及穿刺、斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_gauntlets"
          },
          {
            "id": "w3_netflix_pants_2",
            "name": {
              "zh-CN": "宗师级遗弃狼下装",
              "en": "Grandmaster Forgotten Wolven Trousers"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Pants 2')",
            "desc": "宗师级遗弃狼战裙：+12% 法印强度，以及斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_trousers"
          },
          {
            "id": "w3_netflix_boots_2",
            "name": {
              "zh-CN": "宗师级遗弃狼靴子",
              "en": "Grandmaster Forgotten Wolven Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Netflix Boots 2')",
            "desc": "宗师级遗弃狼靴子：+12% 亚登法印强度，以及穿刺、钝击、斩击与怪物伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Grandmaster_forgotten_Wolven_boots"
          }
        ]
      },
      {
        "category": "🐻 宗师级熊学派全套重甲 (Grandmaster Ursine School Set)",
        "commands": [
          {
            "id": "w3_gm_bear_silver",
            "name": {
              "zh-CN": "宗师级熊学派银剑",
              "en": "Grandmaster Ursine Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear School silver sword 4')",
            "desc": "拜年剑法核心重剑，肾上腺素生成速度与暴击伤害极高。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-school-silver-sword-4"
          },
          {
            "id": "w3_gm_bear_steel",
            "name": {
              "zh-CN": "宗师级熊学派钢剑",
              "en": "Grandmaster Ursine Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear School steel sword 4')",
            "desc": "宗师级熊学派钢剑：+22% 肾上腺素点获取、+75% 暴击伤害加成、+5% 暴击率、+14% 肢解几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-school-steel-sword-4"
          },
          {
            "id": "w3_gm_bear_armor",
            "name": {
              "zh-CN": "宗师级熊学派重防具胸甲",
              "en": "Grandmaster Ursine Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear Armor 4')",
            "desc": "宗师级熊学派重甲胸甲：+22% 肾上腺素点获取，以及穿刺、钝击、斩击与怪物伤害抗性加成。套装特效：昆恩护盾破碎时有几率免耗蓝重新生成（每件 +5%，六件时上限 30%）；穿满 6 件后，与昆恩法印相关技能造成的伤害 +200%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-armor-4"
          },
          {
            "id": "w3_gm_bear_gloves",
            "name": {
              "zh-CN": "宗师级熊学派手套",
              "en": "Grandmaster Ursine Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear Gloves 4')",
            "desc": "极具防护力的重甲铁手套，增加暴击伤害与劈砍抗性。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-gloves-4"
          },
          {
            "id": "w3_gm_bear_pants",
            "name": {
              "zh-CN": "宗师级熊学派裤子",
              "en": "Grandmaster Ursine Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear Pants 4')",
            "desc": "宗师级熊学派裤子：+11% 肾上腺素点获取，以及穿刺、斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-pants-4"
          },
          {
            "id": "w3_gm_bear_boots",
            "name": {
              "zh-CN": "宗师级熊学派靴子",
              "en": "Grandmaster Ursine Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Bear Boots 4')",
            "desc": "宗师级熊学派靴子：+11% 肾上腺素点获取，以及穿刺、钝击、斩击与怪物伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/bear-boots-4"
          }
        ]
      },
      {
        "category": "🐱 宗师级猫学派轻甲套装 (Grandmaster Feline School Set)",
        "commands": [
          {
            "id": "w3_gm_cat_silver",
            "name": {
              "zh-CN": "宗师级猫学派银剑",
              "en": "Grandmaster Feline Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx School silver sword 4')",
            "desc": "宗师级猫学派银剑：+15% 阿尔德法印强度、+10% 暴击率、+15% 流血几率、+10% 肢解几率、+20% 怪物经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-school-silver-sword-4"
          },
          {
            "id": "w3_gm_cat_steel",
            "name": {
              "zh-CN": "宗师级猫学派钢剑",
              "en": "Grandmaster Feline Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx School steel sword 4')",
            "desc": "宗师级猫学派钢剑：+15% 阿尔德法印强度、+10% 暴击率、+15% 流血几率、+10% 肢解几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-school-steel-sword-4"
          },
          {
            "id": "w3_gm_cat_armor",
            "name": {
              "zh-CN": "宗师级猫学派轻型防具",
              "en": "Grandmaster Feline Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx Armor 4')",
            "desc": "宗师级猫学派轻甲（带兜帽的刺客皮甲）：+22% 攻击力，以及穿刺、斩击、怪物与元素伤害抗性加成。套装特效：重击命中后 3 秒内快速攻击伤害提升（按已穿戴件数叠加）；穿满 6 件后，背后攻击伤害 +50% 并有几率眩晕目标（消耗 1 点肾上腺素）。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-armor-4"
          },
          {
            "id": "w3_gm_cat_gloves",
            "name": {
              "zh-CN": "宗师级猫学派手套",
              "en": "Grandmaster Feline Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx Gloves 4')",
            "desc": "宗师级猫学派手套：+11% 攻击力，以及穿刺、斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-gloves-4"
          },
          {
            "id": "w3_gm_cat_pants",
            "name": {
              "zh-CN": "宗师级猫学派裤子",
              "en": "Grandmaster Feline Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx Pants 4')",
            "desc": "刺客紧身长裤，大幅提升闪避灵活性与暴击几率加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-pants-4"
          },
          {
            "id": "w3_gm_cat_boots",
            "name": {
              "zh-CN": "宗师级猫学派靴子",
              "en": "Grandmaster Feline Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Lynx Boots 4')",
            "desc": "轻型潜行靴，奔跑速度极快且降低脚步惊扰范围。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/lynx-boots-4"
          }
        ]
      },
      {
        "category": "🦅 宗师级狮鹫学派法印套装 (Grandmaster Griffin School Set)",
        "commands": [
          {
            "id": "w3_gm_griffin_silver",
            "name": {
              "zh-CN": "宗师级狮鹫学派银剑",
              "en": "Grandmaster Griffin Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon School silver sword 4')",
            "desc": "法印流核心银剑，直接提升全部 5 种猎魔人法印的法术强度。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-school-silver-sword-4"
          },
          {
            "id": "w3_gm_griffin_steel",
            "name": {
              "zh-CN": "宗师级狮鹫学派钢剑",
              "en": "Grandmaster Griffin Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon School steel sword 4')",
            "desc": "法印增幅钢剑，加快法印释放后的活力恢复速度。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-school-steel-sword-4"
          },
          {
            "id": "w3_gm_griffin_armor",
            "name": {
              "zh-CN": "宗师级狮鹫学派防具胸甲",
              "en": "Grandmaster Griffin Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon Armor 4')",
            "desc": "宗师级狮鹫学派胸甲：+22% 法印强度，以及穿刺、钝击、斩击与怪物伤害抗性加成。套装特效：用耐力施放一次法印后，3 秒内下一个法印施放不消耗耐力；穿满 6 件后亚登陷阱范围 +40%，站在亚登陷阱内时耐力回复与法印强度大幅提升，受到的伤害降低。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-armor-4"
          },
          {
            "id": "w3_gm_griffin_gloves",
            "name": {
              "zh-CN": "宗师级狮鹫学派手套",
              "en": "Grandmaster Griffin Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon Gloves 4')",
            "desc": "宗师级狮鹫学派手套：+11% 法印强度，以及穿刺、斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-gloves-4"
          },
          {
            "id": "w3_gm_griffin_pants",
            "name": {
              "zh-CN": "宗师级狮鹫学派裤子",
              "en": "Grandmaster Griffin Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon Pants 4')",
            "desc": "宗师级狮鹫下装，提供卓越的元素抗性与伤害减免。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-pants-4"
          },
          {
            "id": "w3_gm_griffin_boots",
            "name": {
              "zh-CN": "宗师级狮鹫学派靴子",
              "en": "Grandmaster Griffin Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Gryphon Boots 4')",
            "desc": "宗师级狮鹫长靴，稳定站桩连续法印施法不被打断。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/gryphon-boots-4"
          }
        ]
      },
      {
        "category": "🐍 飞狮怪与毒蛇学派套装 (Manticore & Viper School Sets)",
        "commands": [
          {
            "id": "w3_gm_manticore_silver",
            "name": {
              "zh-CN": "师匠级飞狮怪银剑",
              "en": "Manticore Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf School silver sword 1')",
            "desc": "陶森特炼金大师银剑，提升暴击伤害与毒性容忍阈值。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Manticore_silver_sword"
          },
          {
            "id": "w3_gm_manticore_steel",
            "name": {
              "zh-CN": "师匠级飞狮怪钢剑",
              "en": "Manticore Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf School steel sword 1')",
            "desc": "飞狮怪钢剑：+250 护甲穿透、+50% 暴击伤害加成、+5% 暴击率、+10% 流血几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Manticore_steel_sword"
          },
          {
            "id": "w3_gm_manticore_armor",
            "name": {
              "zh-CN": "师匠级飞狮怪防具胸甲",
              "en": "Manticore Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf Armor 1')",
            "desc": "飞狮怪防具胸甲：+5 最大毒性上限，以及穿刺、斩击与怪物伤害抗性加成、+25% 暴击伤害加成。套装特效：暴击率与暴击伤害加成同样作用于炸弹，且炸弹投掷无延迟；穿满 6 件后炼金道具最大携带充能数 +1。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/red-wolf-armor-1"
          },
          {
            "id": "w3_gm_manticore_gloves",
            "name": {
              "zh-CN": "师匠级飞狮怪手套",
              "en": "Manticore Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf Gloves 1')",
            "desc": "增加药水毒性抗性与暴击几率加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/red-wolf-gloves-1"
          },
          {
            "id": "w3_gm_manticore_pants",
            "name": {
              "zh-CN": "师匠级飞狮怪裤子",
              "en": "Manticore Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf Pants 1')",
            "desc": "提升炼金炸弹携带数量与毒素伤害抵抗。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/red-wolf-pants-1"
          },
          {
            "id": "w3_gm_manticore_boots",
            "name": {
              "zh-CN": "师匠级飞狮怪靴子",
              "en": "Manticore Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Red Wolf Boots 1')",
            "desc": "提供高额毒抗与穿刺劈砍抗性。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/red-wolf-boots-1"
          },
          {
            "id": "w3_viper_silver",
            "name": {
              "zh-CN": "毒蛇剧毒银剑",
              "en": "Viper Venomous Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Viper School silver sword')",
            "desc": "毒蛇学派银剑：+25% 阿尔德法印强度、+75% 暴击伤害加成、+10% 暴击率、15% 中毒几率、+20% 怪物经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/ep1-viper-school-silver-sword"
          },
          {
            "id": "w3_viper_steel",
            "name": {
              "zh-CN": "毒蛇剧毒钢剑",
              "en": "Viper Venomous Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Viper School steel sword')",
            "desc": "毒蛇学派钢剑：+25% 阿尔德法印强度、+75% 暴击伤害加成、+10% 暴击率、15% 中毒几率、+5% 人形与非人类敌人经验加成。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/ep1-viper-school-steel-sword"
          },
          {
            "id": "w3_viper_armor",
            "name": {
              "zh-CN": "毒蛇学派护甲 (开场 CG 同款黑皮甲)",
              "en": "Viper Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Witcher Armor')",
            "desc": "与白果园开场动画同款的黑色鳞甲：+50% 中毒抗性，以及穿刺、斩击、怪物与元素伤害抗性加成。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Legendary_Viper_armor"
          },
          {
            "id": "w3_viper_gloves",
            "name": {
              "zh-CN": "毒蛇学派手套",
              "en": "Viper Gloves"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Witcher Gloves')",
            "desc": "毒蛇战甲皮手套，提升物理攻击与流血中毒施加几率。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Viper_gauntlets"
          },
          {
            "id": "w3_viper_pants",
            "name": {
              "zh-CN": "毒蛇学派裤子",
              "en": "Viper Pants"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Witcher Pants')",
            "desc": "毒蛇鳞纹战术裤，提供极高的钝击与元素防御。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Viper_trousers"
          },
          {
            "id": "w3_viper_boots",
            "name": {
              "zh-CN": "毒蛇学派靴子",
              "en": "Viper Boots"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('EP1 Witcher Boots')",
            "desc": "毒蛇防水战靴，提升移动稳定性与毒素抗性。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Viper_boots"
          }
        ]
      },
      {
        "category": "🗡️ 传奇武器与资料片专属装备 (Legendary Relics & Iconic Blades)",
        "commands": [
          {
            "id": "w3_aerondight",
            "name": {
              "zh-CN": "湖中之剑 (血与酒成长型银剑)",
              "en": "Aerondight (Endless Growth)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Aerondight EP2')",
            "desc": "每次命中为该剑叠加一层能量（最多 10 层），每层增伤 10%；满层时攻击必定暴击，若在满层状态下击杀敌人，会永久提升该剑的基础伤害（上限随角色等级提高）。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Aerondight"
          },
          {
            "id": "w3_iris_olgierd_sabre",
            "name": {
              "zh-CN": "爱丽丝 (欧吉尔德的血弯刀)",
              "en": "Iris (Olgierd Sabre)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Olgierd Sabre')",
            "desc": "战斗中会随攻击积蓄能量，剑身变红后使用重击可打出一次威力更强的攻击，但会消耗杰洛特自身部分生命值。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/olgierd-sabre"
          },
          {
            "id": "w3_caretaker_shovel",
            "name": {
              "zh-CN": "看门人的铲子",
              "en": "Caretaker Shovel"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Caretaker Shovel')",
            "desc": "欧吉尔德庄园中的铲子，攻击造成的伤害有 10% 转化为生命值回复给杰洛特。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/caretaker-shovel"
          },
          {
            "id": "w3_winters_blade",
            "name": {
              "zh-CN": "冬之刃 (克拉奇家传剑)",
              "en": "Winter's Blade"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q402 Skellige sword 3')",
            "desc": "史凯利格克拉奇家族传剑：+40 护甲穿透、+55% 暴击伤害加成、+10% 冻结几率；次世代版本下伤害会随角色等级自动调整。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Winter%27s_Blade"
          },
          {
            "id": "w3_fate_sword",
            "name": {
              "zh-CN": "命运 (经典遗物银剑)",
              "en": "Fate Silver Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Fate')",
            "desc": "拥有 3 个符文镶嵌孔的银剑：+2%～10% 伊格尼法印强度、+2%～10% 亚克西法印强度（两者数值相同、随机生成）、+10% 击晕几率。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/fate"
          },
          {
            "id": "w3_toussaint_steel_3",
            "name": {
              "zh-CN": "陶森特骑士钢剑",
              "en": "Toussaint Knight's Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Toussaint steel sword 3')",
            "desc": "陶森特骑士钢剑：+300 护甲穿透、+30% 昆恩法印强度、+100% 暴击伤害加成、+20% 暴击率、+15% 点燃几率。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/toussaint-steel-sword-3"
          },
          {
            "id": "w3_vampire_mask_q704",
            "name": {
              "zh-CN": "亨盖得吸血鬼面具",
              "en": "Hen Gaidth Vampire Mask"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q704_vampire_mask')",
            "desc": "暗影长者之穴中找到的吸血鬼面具；与亨盖得全套装备搭配时，击杀敌人可回复生命值，回复量为已穿戴套装件数 × 最大生命值的 1%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/q704-vampire-mask"
          },
          {
            "id": "w3_vampire_armor_q704",
            "name": {
              "zh-CN": "亨盖得吸血鬼全身血甲",
              "en": "Hen Gaidth Vampire Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q704_vampire_armor')",
            "desc": "赤红色的高阶吸血鬼铠甲，提供极高劈砍与穿刺防御，穿戴套装击败敌人可不断回复生命。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/q704-vampire-armor"
          },
          {
            "id": "w3_vampire_steel_sword_q704",
            "name": {
              "zh-CN": "亨盖得吸血鬼钢剑",
              "en": "Hen Gaidth Steel Sword"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q704 vampire steel sword')",
            "desc": "亨盖得套装钢剑：+150 护甲穿透、+75% 暴击伤害加成、+15% 暴击率、+15% 流血几率、+15% 眩晕几率。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/q704-vampire-steel-sword"
          },
          {
            "id": "w3_tesham_mutna_armor",
            "name": {
              "zh-CN": "特斯汉穆那吸血鬼黑甲 (黑金铠甲)",
              "en": "Tesham Mutna Armor"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q702_vampire_armor')",
            "desc": "血与酒特斯汉穆那废墟古老吸血鬼套装，纯黑金属重装，击杀敌人吸收生命活力。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Tesham_Mutna_armor"
          },
          {
            "id": "w3_tesham_mutna_mask",
            "name": {
              "zh-CN": "特斯汉穆那吸血鬼面具",
              "en": "Tesham Mutna Mask"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('q702_vampire_mask')",
            "desc": "特斯汉穆那遗迹假面，搭配特斯汉穆那全套防具激活吸血鬼套装击杀吸血特效。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Tesham_Mutna_mask"
          }
        ]
      },
      {
        "category": "🧪 高等魔药与炼金药 (Superior Potions & Decoctions)",
        "commands": [
          {
            "id": "w3_potion_swallow_sup",
            "name": {
              "zh-CN": "高等燕子魔药",
              "en": "Superior Swallow"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Swallow 3')",
            "desc": "加速生命值回复，且受到伤害不会打断回复效果；战斗中同样持续回血。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_potion_thunderbolt_sup",
            "name": {
              "zh-CN": "高等雷霆魔药",
              "en": "Superior Thunderbolt"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Thunderbolt 3')",
            "desc": "延长药效持续时间，并提升攻击力（约 +35%）；暴风雨天气下攻击必定暴击。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_potion_white_honey_sup",
            "name": {
              "zh-CN": "高等白蜂蜜 (瞬间清空全部毒性与异常)",
              "en": "Superior White Honey"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Honey 3')",
            "desc": "立刻清除当前体内累积的所有药水毒性与负面状态，重置药效。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_potion_tawny_owl_sup",
            "name": {
              "zh-CN": "高等黄褐色猫头鹰",
              "en": "Superior Tawny Owl"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Tawny Owl 3')",
            "desc": "加速活力（耐力）回复速度并延长药效持续时间；夜晚期间药效不会过期。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_dec_ekhidna",
            "name": {
              "zh-CN": "海克娜煎药",
              "en": "Ekhidna Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 21')",
            "desc": "做出消耗活力的动作（如施放法印、翻滚）时回复一定生命值。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Ekhidna_decoction"
          },
          {
            "id": "w3_dec_ekimmara",
            "name": {
              "zh-CN": "艾基马拉煎药",
              "en": "Ekimmara Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 7')",
            "desc": "原条目名称与代码张冠李戴(把艾基马拉 Ekimmara 与海克娜 Ekhidna 的名字/代码对调了)，现已按效果对应修正：造成伤害的一部分转化为生命值回复。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Ekimmara_decoction"
          },
          {
            "id": "w3_dec_troll",
            "name": {
              "zh-CN": "巨魔煎药 (战斗内外持续回血)",
              "en": "Troll Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 12')",
            "desc": "战斗内外持续回复生命值；次世代版本下，战斗中每击杀一名敌人额外回复 20 点生命，药效持续 30 分钟。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Troll_decoction"
          },
          {
            "id": "w3_dec_katakan",
            "name": {
              "zh-CN": "卡塔卡恩煎药 (常驻暴击率提升)",
              "en": "Katakan Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 1')",
            "desc": "次世代版本下恒定提升 10% 暴击几率（此前版本为 5%）。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Katakan_decoction"
          },
          {
            "id": "w3_dec_succubus",
            "name": {
              "zh-CN": "女夜魔煎药 (战斗时间越长攻击力越猛)",
              "en": "Succubus Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 14')",
            "desc": "战斗中攻击力随时间持续递增，直至达到最高峰值。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Succubus_decoction"
          },
          {
            "id": "w3_dec_griffin",
            "name": {
              "zh-CN": "大狮鹫煎药",
              "en": "Archgriffin Decoction"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Mutagen 4')",
            "desc": "若还有剩余活力，重击会消耗全部活力，并在造成普通伤害后额外扣除目标最大生命值 5% 的生命值。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Archgriffin_decoction"
          }
        ]
      },
      {
        "category": "💣 高级剑油、炸弹与特级符文石 (Superior Oils, Bombs & Greater Runes)",
        "commands": [
          {
            "id": "w3_oil_specter_sup",
            "name": {
              "zh-CN": "高等残灵生物油 (克制妖灵类)",
              "en": "Superior Specter Oil"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Specter Oil 3')",
            "desc": "对妖灵等灵体类怪物（Specter）造成的攻击力提升 50%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/specter-oil-3"
          },
          {
            "id": "w3_oil_necrophage_sup",
            "name": {
              "zh-CN": "高等食尸生物油 (克制水鬼/食尸鬼类)",
              "en": "Superior Necrophage Oil"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Necrophage Oil 3')",
            "desc": "对食尸生物（如水鬼、食尸鬼、孽鬼等 Necrophage）造成的攻击力提升 50%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/necrophage-oil-3"
          },
          {
            "id": "w3_oil_vampire_sup",
            "name": {
              "zh-CN": "高等吸血鬼油 (克制吸血鬼类)",
              "en": "Superior Vampire Oil"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Vampire Oil 3')",
            "desc": "对吸血鬼类怪物（如卡塔卡恩、蝠翼魔、吸血女妖等 Vampire）造成的攻击力提升 50%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/vampire-oil-3"
          },
          {
            "id": "w3_oil_cursed_sup",
            "name": {
              "zh-CN": "高等诅咒生物油 (克制狼人/尸婴类)",
              "en": "Superior Cursed Oil"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Cursed Oil 3')",
            "desc": "对诅咒类生物（如狼人、尸婴等 Cursed One）造成的攻击力提升 50%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/cursed-oil-3"
          },
          {
            "id": "w3_oil_relict_sup",
            "name": {
              "zh-CN": "高等类魔油 (克制鹿首精/林中夫人类)",
              "en": "Superior Relict Oil"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Relic Oil 3')",
            "desc": "对远古魔法类生物（Relict，如鹿首精、林中夫人等）造成的攻击力提升 50%。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/relic-oil-3"
          },
          {
            "id": "w3_bomb_grapeshot_sup",
            "name": {
              "zh-CN": "高等蜂窝炸弹",
              "en": "Superior Grapeshot"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Grapeshot 3', 10)",
            "desc": "对爆炸范围内的敌人造成破片与火焰伤害，伤害无视护甲，可摧毁怪物巢穴。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_bomb_dancing_star_sup",
            "name": {
              "zh-CN": "高等舞动之星炸弹 (大范围烈焰燃烧地毯)",
              "en": "Superior Dancing Star"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dancing Star 3', 10)",
            "desc": "制造大面积持续燃烧火海，点燃敌人并使其陷入长时间抱头惨叫瘫痪。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_bomb_northern_wind_sup",
            "name": {
              "zh-CN": "高等北风炸弹",
              "en": "Superior Northern Wind"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('White Frost 3', 10)",
            "desc": "使爆炸范围内的敌人陷入冰冻（持续约 10 秒），命中冻结目标会造成额外伤害，并有几率直接即死。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_bomb_dimeritium_sup",
            "name": {
              "zh-CN": "高等阻魔金炸弹",
              "en": "Superior Dimeritium Bomb"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Dwimeritium Bomb 3', 10)",
            "desc": "释放阻魔金粉尘，短时间内阻断范围内怪物使用魔法类能力，云雾消散后效果还会再持续一段时间，总持续约 30 秒。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_rune_chernobog_sup",
            "name": {
              "zh-CN": "特级元素符文石 x10",
              "en": "Greater Elemental Rune x10"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Rune elemental greater', 10)",
            "desc": "附魔武器符文，三孔全部镶嵌可提升近战武器的元素伤害加成（具体数值未在可核实来源中给出，原描述的「切尔诺伯格」为该符文的传说别名而非内部代码/固定加成数字）。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Greater_Chernobog_runestone"
          },
          {
            "id": "w3_glyph_quen_sup",
            "name": {
              "zh-CN": "特级昆恩字印 x10 (+10% 昆恩护盾强度)",
              "en": "Greater Glyph of Quen x10"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Glyph quen greater', 10)",
            "desc": "镶嵌在护甲符文卡槽中的字印，提供 +10% 昆恩法印强度；装备在多件护甲上时效果可叠加。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/glyph-quen-greater"
          }
        ]
      },
      {
        "category": "🃏 昆特牌牌组与对局指令 (Gwent Decks & Match Commands)",
        "commands": [
          {
            "id": "w3_secretgwint",
            "name": {
              "zh-CN": "开始一局昆特牌对局 (对战AI)",
              "en": "Start a Gwent Match"
            },
            "syntax_type": "redengine_cmd",
            "code": "secretgwint",
            "desc": "立即开始一局与AI对战的昆特牌比赛；并不会直接把全部卡牌加入牌库（集卡需用 addgwintcards 或逐张 additem）。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/secretgwint"
          },
          {
            "id": "w3_wingwint",
            "name": {
              "zh-CN": "直接判定当前昆特牌对局获胜",
              "en": "Instant Win Current Gwent Match"
            },
            "syntax_type": "redengine_cmd",
            "code": "winGwint(true)",
            "desc": "在对局进行中的任意时刻输入，直接判定当前昆特牌对局获胜（对方直接认输结算）。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/wingwint"
          },
          {
            "id": "w3_addgwintcards",
            "name": {
              "zh-CN": "注入全套基础昆特牌组",
              "en": "Add Basic Gwent Cards"
            },
            "syntax_type": "redengine_cmd",
            "code": "addgwintcards",
            "desc": "将游戏开局缺失的基础势力作战单位牌各补充一份入库。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/addgwintcards"
          },
          {
            "id": "w3_card_geralt",
            "name": {
              "zh-CN": "利维亚的杰洛特 (15点中立近战英雄金卡)",
              "en": "Gwent Card: Geralt of Rivia (15 Pts)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_geralt')",
            "desc": "中立近战英雄卡，战力 15 点；作为英雄牌免疫特殊卡牌效果，登场时会额外从牌库中找出并打出萝卜卡。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_card_ciri",
            "name": {
              "zh-CN": "希里 (15点中立近战英雄金卡)",
              "en": "Gwent Card: Ciri (15 Pts)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_ciri')",
            "desc": "中立近战英雄卡，战力 15 点；作为英雄牌免疫特殊卡牌效果，登场时会额外从牌库中找出并打出萝卜卡。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_card_yennefer",
            "name": {
              "zh-CN": "叶奈法 (7点医生复活英雄金卡)",
              "en": "Gwent Card: Yennefer of Vengerberg"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_yennefer')",
            "desc": "中立远程英雄卡，战力 7 点；登场时可从己方墓地选择一张普通单位卡（不含英雄与特殊卡）直接复活打出。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_card_mysterious_elf",
            "name": {
              "zh-CN": "神秘精灵阿瓦拉克 (0点间谍金卡)",
              "en": "Gwent Card: Avallac'h (0 Pt Spy)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_avallach')",
            "desc": "0 点点数的间谍卡：登场后置于对方场上（计入对方总分），同时可从自己牌库抽 2 张牌；作为英雄牌免疫特殊卡牌效果。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          },
          {
            "id": "w3_card_roach",
            "name": {
              "zh-CN": "萝卜 (次世代新版中立牌)",
              "en": "Gwent Card: Roach (Next-Gen)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('gwint_card_roach')",
            "desc": "次世代版 / 完全版新增的中立昆特牌，战力 3 点，为普通单位卡（非英雄卡），本身没有特殊技能。",
            "framework_required": "None (Native Console)",
            "source": "https://witcher.fandom.com/wiki/Roach_(gwent_card)"
          }
        ]
      },
      {
        "category": "🗺️ 全大陆路标瞬移、迷雾全开与城市传送 (World Exploration & Fast Travel)",
        "commands": [
          {
            "id": "w3_showallft",
            "name": {
              "zh-CN": "解锁全部快速旅行路标",
              "en": "Show All Fast Travel Signposts"
            },
            "syntax_type": "redengine_cmd",
            "code": "ShowAllFT(1)",
            "desc": "解锁大地图上白果园、威伦、诺维格瑞、史凯利格与陶森特的全部快速旅行路标。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/showallft"
          },
          {
            "id": "w3_allowft",
            "name": {
              "zh-CN": "允许在地图任意位置快速旅行",
              "en": "Allow Fast Travel Anywhere"
            },
            "syntax_type": "redengine_cmd",
            "code": "AllowFT(1)",
            "desc": "允许在地图上任意已探索位置直接打开地图进行快速旅行，无需先跑到路标旁。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/allowft"
          },
          {
            "id": "w3_showpins",
            "name": {
              "zh-CN": "点亮全大陆所有未探索的 '?' 问号标记",
              "en": "Show All Question Mark Pins"
            },
            "syntax_type": "redengine_cmd",
            "code": "ShowPins(1)",
            "desc": "强迫症玩家清图福音，将大地图上所有隐藏的问号宝藏与魔力之所全息标注。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/showpins"
          },
          {
            "id": "w3_showknownpins",
            "name": {
              "zh-CN": "显示所有已知地标图标",
              "en": "Show All Known Pins"
            },
            "syntax_type": "redengine_cmd",
            "code": "ShowKnownPins(1)",
            "desc": "将地图上已知商贩、铁匠与理发师图标常驻显示。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/showknownpins"
          },
          {
            "id": "w3_goto_novigrad",
            "name": {
              "zh-CN": "瞬间传送到诺维格瑞自由城 (Novigrad)",
              "en": "Fast Travel to Novigrad"
            },
            "syntax_type": "redengine_cmd",
            "code": "gotoNovigrad",
            "desc": "立即跨地图传送到北方最大繁华都市诺维格瑞教皇广场中心。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/gotonovigrad"
          },
          {
            "id": "w3_goto_skellige",
            "name": {
              "zh-CN": "瞬间传送到史凯利格群岛 (Skellige)",
              "en": "Fast Travel to Skellige"
            },
            "syntax_type": "redengine_cmd",
            "code": "gotoSkellige",
            "desc": "免去乘船海难剧情，直接传送至史凯利格大史凯利格岛主城堡大门前。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/gotoskellige"
          },
          {
            "id": "w3_goto_kaermorhen",
            "name": {
              "zh-CN": "瞬间传送到狼学派老巢凯尔莫罕 (Kaer Morhen)",
              "en": "Fast Travel to Kaer Morhen"
            },
            "syntax_type": "redengine_cmd",
            "code": "gotoKaerMohren",
            "desc": "瞬间回到巍峨的群山堡垒凯尔莫罕主庭院。",
            "framework_required": "None (Native Console)",
            "source": "https://web.archive.org/web/20260518032436/https://primagames.com/tips/witcher-3-next-gen-console-commands-full-list-of-cheats"
          },
          {
            "id": "w3_goto_prolog",
            "name": {
              "zh-CN": "瞬间传送回新手村白果园 (White Orchard)",
              "en": "Fast Travel to White Orchard"
            },
            "syntax_type": "redengine_cmd",
            "code": "gotoProlog",
            "desc": "快速传送回新手村白果园酒馆旅店前，补齐错过的早期支线。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/gotoprolog"
          },
          {
            "id": "w3_goto_wyzima",
            "name": {
              "zh-CN": "瞬间传送到维吉玛皇家城堡 (Wyzima)",
              "en": "Fast Travel to Wyzima Palace"
            },
            "syntax_type": "redengine_cmd",
            "code": "gotoWyzima",
            "desc": "传送到泰莫利亚皇宫城堡，与尼弗迦德大帝恩希尔当面对质。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/gotowyzima"
          }
        ]
      },
      {
        "category": "⏱️ 昼夜时间流速、天气调控与坐骑马匹掌控 (Time, Weather & Roach Horse Tuning)",
        "commands": [
          {
            "id": "w3_settime_12",
            "name": {
              "zh-CN": "将游戏内时间设为正午 12:00",
              "en": "Set Time to Noon (12:00)"
            },
            "syntax_type": "redengine_cmd",
            "code": "settime(1, 12, 0, 0)",
            "desc": "将游戏内时间设置为正午 12 点。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/settime"
          },
          {
            "id": "w3_settime_0",
            "name": {
              "zh-CN": "将世界时间跳转至午夜 00:00 (狂猎降临时刻)",
              "en": "Set Time to Midnight (00:00)"
            },
            "syntax_type": "redengine_cmd",
            "code": "settime(1, 0, 0, 0)",
            "desc": "定格午夜，让日间女妖转化为夜间妖灵，营造极佳的魔幻恐怖氛围。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/settime"
          },
          {
            "id": "w3_makeitrain",
            "name": {
              "zh-CN": "召唤降雨天气",
              "en": "Make It Rain"
            },
            "syntax_type": "redengine_cmd",
            "code": "makeitrain",
            "desc": "将当前天气切换为下雨。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/makeitrain"
          },
          {
            "id": "w3_stoprain",
            "name": {
              "zh-CN": "停止降雨",
              "en": "Stop Rain"
            },
            "syntax_type": "redengine_cmd",
            "code": "stoprain",
            "desc": "停止当前的降雨天气。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/stoprain"
          },
          {
            "id": "w3_weather_storm",
            "name": {
              "zh-CN": "切换为暴风雨天气",
              "en": "Set Storm Weather"
            },
            "syntax_type": "redengine_cmd",
            "code": "changeweather('WT_Rain_Storm')",
            "desc": "将天气切换为暴风雨。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/weather"
          },
          {
            "id": "w3_weather_clear",
            "name": {
              "zh-CN": "切换为晴朗天气",
              "en": "Set Clear Weather"
            },
            "syntax_type": "redengine_cmd",
            "code": "changeweather('WT_Clear')",
            "desc": "将天气切换为晴朗无云。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/weather"
          },
          {
            "id": "w3_horse_saddle_4",
            "name": {
              "zh-CN": "鲍克兰骑兵马鞍 (提升马匹体力上限)",
              "en": "Beauclair Cavalry Saddle (Max Stamina)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Horse Saddle 4')",
            "desc": "为萝卜装备陶森特骑兵马鞍，提升其体力（耐力）上限。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/items/horse-saddle-4"
          },
          {
            "id": "w3_horse_blinders_3",
            "name": {
              "zh-CN": "鲍克兰马盲目镜 (+60 惊慌度上限)",
              "en": "Beauclair Blinders (Anti-Panic)"
            },
            "syntax_type": "redengine_cmd",
            "code": "additem('Horse Blinder 3')",
            "desc": "为萝卜装备陶森特马用眼罩，使其惊慌度上限 +60，更不容易因怪物惊吓而将杰洛特甩下马。",
            "framework_required": "None (Native Console)",
            "source": "https://segmentnext.com/witcher-3-item-codes"
          }
        ]
      },
      {
        "category": "🎭 角色外观造型、希里切换与视觉特写 (Appearance, Ciri Switch & Visual FX)",
        "commands": [
          {
            "id": "w3_ciri_switch",
            "name": {
              "zh-CN": "切换操控角色为希里",
              "en": "Switch Player to Ciri"
            },
            "syntax_type": "redengine_cmd",
            "code": "Ciri",
            "desc": "将当前操控角色切换为希里，可使用她的瞬移突进能力。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/ciri"
          },
          {
            "id": "w3_geralt_switch",
            "name": {
              "zh-CN": "恢复操控利维亚的杰洛特 (Geralt)",
              "en": "Switch Back to Geralt"
            },
            "syntax_type": "redengine_cmd",
            "code": "Geralt",
            "desc": "从希里或其他状态平滑切回利维亚的杰洛特主角视角，恢复全部猎魔人法印与背包物品栏系统。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/geralt"
          },
          {
            "id": "w3_shave",
            "name": {
              "zh-CN": "剃除杰洛特胡须",
              "en": "Shave Geralt Beard"
            },
            "syntax_type": "redengine_cmd",
            "code": "shave",
            "desc": "立即剃除杰洛特的胡须。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/shave"
          },
          {
            "id": "w3_setbeard_1",
            "name": {
              "zh-CN": "瞬间长出威严茂密的络腮胡",
              "en": "Set Full Bushy Beard"
            },
            "syntax_type": "redengine_cmd",
            "code": "setbeard(1)",
            "desc": "将杰洛特的胡须状态瞬间锁定为生长完全的沧桑大络腮胡须。",
            "framework_required": "None (Native Console)",
            "source": "https://web.archive.org/web/20260518032436/https://primagames.com/tips/witcher-3-next-gen-console-commands-full-list-of-cheats"
          },
          {
            "id": "w3_dismember",
            "name": {
              "zh-CN": "开启击杀必定触发断肢效果",
              "en": "Always Dismember on Kill"
            },
            "syntax_type": "redengine_cmd",
            "code": "dismember",
            "desc": "开启后，终结敌人的最后一击会触发慢动作断肢效果。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/dismember"
          },
          {
            "id": "w3_cat_1",
            "name": {
              "zh-CN": "开启猫之视野夜视夜瞳 (地牢无需火把亮如白昼)",
              "en": "Enable Cat Night Vision"
            },
            "syntax_type": "redengine_cmd",
            "code": "Cat(1)",
            "desc": "直接开启黑白高对比度夜视热感视野，深入古墓洞穴无需右手举火把即可看清每一个角落。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/cat"
          },
          {
            "id": "w3_cat_0",
            "name": {
              "zh-CN": "关闭猫之视野夜视",
              "en": "Disable Cat Night Vision"
            },
            "syntax_type": "redengine_cmd",
            "code": "Cat(0)",
            "desc": "关闭夜视视野，恢复自然光影色彩呈现。",
            "framework_required": "None (Native Console)",
            "source": "https://commands.gg/witcher3/cat"
          },
          {
            "id": "w3_drunk_1",
            "name": {
              "zh-CN": "开启醉酒晃动与重影模糊视觉特效",
              "en": "Enable Drunk FX"
            },
            "syntax_type": "redengine_cmd",
            "code": "drunk(1)",
            "desc": "模拟杰洛特在酒馆痛饮伏特加后的醉态，视线产生晃动拉伸镜头特效。",
            "framework_required": "None (Native Console)",
            "source": "https://web.archive.org/web/20260518032436/https://primagames.com/tips/witcher-3-next-gen-console-commands-full-list-of-cheats"
          },
          {
            "id": "w3_drunk_0",
            "name": {
              "zh-CN": "解除醉酒状态并恢复正常视觉",
              "en": "Disable Drunk FX"
            },
            "syntax_type": "redengine_cmd",
            "code": "drunk(0)",
            "desc": "瞬间醒酒，消除一切头晕晃动滤镜。",
            "framework_required": "None (Native Console)",
            "source": "https://web.archive.org/web/20260518032436/https://primagames.com/tips/witcher-3-next-gen-console-commands-full-list-of-cheats"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "hd-reworked-project-nextgen",
        "title": "The Witcher 3 HD Reworked Project NextGen Edition",
        "author": "Halk Hogan PL",
        "category": "画面材质 (Visuals / Textures)",
        "desc": "次世代版 / 完全版的材质重制 Mod，重绘岩石、植被、砖墙、木纹等大量场景材质，面向次世代 DX12 版本。",
        "dependencies": [
          "None"
        ],
        "installPath": "The Witcher 3\\Mods\\",
        "installSteps": [
          "1. 确认游戏已升级至次世代版本 (v4.04+)；",
          "2. 下载后直接运行安装程序，指定《巫师3》安装根目录；",
          "3. 进入游戏视频选项，将材质品质调至最高 'HDReworked' 即可生效。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/witcher3/mods/9963",
        "version": "20.0-fixed",
        "downloads": "749.2K",
        "endorsements": "8.1K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "witcher-3-script-merger",
        "title": "Script Merger (CLASSIC)",
        "author": "AnotherSymbiote",
        "category": "核心排错工具 (Utility / Conflict Resolver)",
        "desc": "用于检测并合并多个 Mod 之间的 WitcherScript 冲突代码，解决因脚本冲突导致的 Script Compilation Error 报错。",
        "dependencies": [
          "None"
        ],
        "installPath": "任意独立文件夹 (如 D:\\Tools\\ScriptMerger)",
        "installSteps": [
          "1. 解压后运行 ScriptMerger.exe，在设置中指定《巫师3》安装根目录；",
          "2. 点击 'Refresh' 扫描，勾选检测到的有冲突的脚本点击 'Create Merged Script' 即可。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/witcher3/mods/484",
        "version": "0.6.4",
        "downloads": "3.1M",
        "endorsements": "105.6K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "brothers-in-arms-nextgen",
        "title": "Brothers in Arms - TW3 Bug Fix and Restored Content Collection - Next-Gen",
        "author": "PaulR0013 - MerseyRockoff - konyme",
        "category": "剧情与修复 (Gameplay / Bug Fixes / Cut Content)",
        "desc": "修复《巫师3》本体与两个资料片中的多个遗留 Bug、未使用的 NPC 对话、被截断的过场动画片段与部分任务物品缺失问题。",
        "dependencies": [
          "Script Merger (若有其他脚本Mod)"
        ],
        "installPath": "The Witcher 3\\Mods\\modBrothersInArms\\",
        "installSteps": [
          "1. 下载解压后将 modBrothersInArms 放入 The Witcher 3\\Mods\\ 目录；",
          "2. 若安装了其他剧本或交互 Mod，务必运行 Script Merger 合并冲突脚本。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/witcher3/mods/7329",
        "version": "2.81",
        "downloads": "837.6K",
        "endorsements": "8.1K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "all-quest-objectives-on-map",
        "title": "All Quest Objectives On Map",
        "author": "Wolfmark",
        "category": "界面导航 (UI / Map)",
        "desc": "在大地图上同时显示所有未完成的主线、支线、猎魔委托与寻宝任务的目标点。",
        "dependencies": [
          "None"
        ],
        "installPath": "The Witcher 3\\Mods\\modAllQuestObjectivesOnMap\\",
        "installSteps": [
          "1. 将下载的 modAllQuestObjectivesOnMap 放入 The Witcher 3\\Mods 目录；",
          "2. 启动游戏在大地图左侧勾选全部任务筛选。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/witcher3/mods/943",
        "version": "4.03.13",
        "downloads": "3.5M",
        "endorsements": "81.6K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "friendly-hud-nextgen",
        "title": "(Next Gen Edition) Friendly HUD",
        "author": "wghost81 aka Wasteland Ghost",
        "category": "界面交互 (UI / Immersion)",
        "desc": "非战斗状态下自动隐藏小地图与血条，猎魔人感官开启时在 3D 场景中显示任务标记与罗盘。",
        "dependencies": [
          "None"
        ],
        "installPath": "The Witcher 3\\Mods\\modFriendlyHUD\\",
        "installSteps": [
          "1. 将 modFriendlyHUD 解压放入 The Witcher 3\\Mods\\ 文件夹；",
          "2. 将 bin 文件夹覆盖到游戏安装目录以整合配置菜单。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/witcher3/mods/7290",
        "version": "0.9.9.1NGE",
        "downloads": "261.7K",
        "endorsements": "3.9K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 292030,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/the-witcher-3-wild-hunt-trainer/",
      "version": "v1.0-v4.04+",
      "optionsCount": 22,
      "lastUpdated": "2024-05-22",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限肾上腺素 (Infinite Adrenaline)"
            },
            {
              "key": "Num 5",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 6",
              "action": "无限马匹耐力 (Infinite Horse Stamina)"
            },
            {
              "key": "Num 8",
              "action": "清空敌人耐力 (Drain Enemies Stamina)"
            },
            {
              "key": "Num 9",
              "action": "敌人无法攻击 (Enemies Can’t Attack)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限技能点 (Infinite Skill Points)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无限装备耐久 (Infinite Equipment Durability)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "无限金币 (Infinite Gold)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "零重量 (Zero Weight)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 7",
              "action": "Minimize Horse Fear Level"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "增加 1000 经验 (Add 1000 Exp)"
            },
            {
              "key": "PageUp",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 8",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Num .",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Num +",
              "action": "传送到保存坐标 (Teleport To Saved Location)"
            },
            {
              "key": "Num –",
              "action": "撤销传送 (Undo Teleportation)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "零毒性 (Zero Toxicity)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "无限药水和炸弹 (Infinite Potions & Bombs)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "慢动作 (Slow Motion)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "latestPatch": "v4.04 (次世代版 / 完全版 - 官方 REDkit & 工坊支持)",
    "verifiedPatch": "v4.04（未实测）",
    "radarSecretCode": "老L单机888",
    "pitfallNote": {
      "title": "老L避坑笔记 (巫师3 次世代版 v4.04)",
      "tips": [
        "【零注入原生开启】：次世代版 4.04 官方原生隐藏了调试控制台，只需改动 general.ini 添加 DBGConsoleOn=true 即可，不需要下载任何第三方 exe。",
        "【昆特牌速胜】：打牌输了想砸键盘？控制台输入 winGwint(true) 可以直接判定赢下当前这局牌（执行前先存档）。",
        "【把紫玫瑰要回来】：石之心 DLC 剧情里如果把紫色玫瑰（Violet rose）这个任务道具交出去了，可以用控制台补一支回背包：additem('Violet rose')（执行前先存档）。"
      ]
    },
    "scenarioBundles": [
      {
        "id": "w3_starter_bundle",
        "type": "starter",
        "name": "新手入门指令包",
        "tag": "萌新入门",
        "badge": "入门套装",
        "desc": "开启上帝模式 + 提升攻击伤害 + 获得 100,000 克朗 + 解锁全部快速旅行路标 + 解除路标距离限制，用于快速搭建一个轻松的游戏环境。",
        "highlights": [
          "god 开启上帝模式（杰洛特免疫伤害）",
          "likeaboss 攻击伤害变为敌方最大生命值的 40%（不影响杰洛特受到的伤害）",
          "addmoney(100000) 增加 100,000 克朗",
          "ShowAllFT(1) 解锁全部快速旅行路标",
          "AllowFT(1) 解除路标限制，可在地图任意已探索位置直接快速旅行",
          "大红/大蓝/大绿突变诱发物各 10 个"
        ],
        "code": "// [老L·极客场景套餐] 巫师3次世代版 新手破荒起飞包 (v4.04，未实测)\ngod\nlikeaboss\naddmoney(100000)\nShowAllFT(1)\nAllowFT(1)\nadditem('Greater mutagen red', 10)\nadditem('Greater mutagen blue', 10)\nadditem('Greater mutagen green', 10)"
      }
    ],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】巫师3次世代版 控制台开关\necho ========================================================\necho   【老L·单机避坑局】巫师3次世代版 控制台开关脚本\necho   在 general.ini 里打开 DBGConsoleOn；改之前另存 general.ini.bak\necho ========================================================\necho.\n\nset \"TARGET_DIR=bin\\config\\base\"\nset \"TARGET_FILE=%TARGET_DIR%\\general.ini\"\n\nif not exist \"bin\\config\\base\\general.ini\" (\n    echo [!] 当前目录下没有 bin\\config\\base\\general.ini，脚本什么都没改。\n    echo     请把本脚本放到《巫师3》游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\ncopy /y \"%TARGET_FILE%\" \"%TARGET_FILE%.bak\" >nul\necho [+] 已另存 %TARGET_FILE%.bak\n\nfindstr /i \"DBGConsoleOn\" \"%TARGET_FILE%\" >nul\nif %errorlevel% equ 0 (\n    echo [i] general.ini 里已有 DBGConsoleOn，把 false 改成 true ...\n    powershell -NoProfile -Command \"(Get-Content '%TARGET_FILE%') -replace '(?i)DBGConsoleOn\\s*=\\s*false', 'DBGConsoleOn=true' | Set-Content '%TARGET_FILE%'\"\n) else (\n    echo.>>\"%TARGET_FILE%\"\n    echo [General]>>\"%TARGET_FILE%\"\n    echo DBGConsoleOn=true>>\"%TARGET_FILE%\"\n    echo [+] 已在 general.ini 末尾加上 [General] 和 DBGConsoleOn=true\n)\n\nfindstr /r /i /c:\"DBGConsoleOn *= *true\" \"%TARGET_FILE%\" >nul\nif errorlevel 1 (\n    echo [!] general.ini 里没找到 DBGConsoleOn=true，请用记事本打开 %TARGET_FILE% 自己检查。\n) else (\n    echo [+] general.ini 里现在有 DBGConsoleOn=true。\n)\n\necho.\necho ========================================================\necho  [i] 进游戏按 ~ (波浪键) 或 @ 键试试控制台。\necho      想还原：把 %TARGET_FILE%.bak 改回 general.ini。\necho      脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "yellow",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "latestSteamPatch": "Patch 5.02 for The Witcher 3: Wild Hunt — Remastered is live!",
    "steamBuildId": "26940956",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 在 2026-11-26 推送了新版本（build 26940956）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后先确认所用 Mod 已标注支持新版本再启用。",
    "lastUpdated": "2026-10-14",
    "heatTier": "solar",
    "radarReason": "recent-update",
    "steamBuildUpdatedAt": "2026-11-26T12:59:11Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认所用 Mod 已标注支持新版本再启用。",
      "en": "After an update, enable mods only once they list support for the new game version."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852985444"
  },
  {
    "id": "baldurs-gate-3",
    "rank": 4,
    "title": "Baldur's Gate 3",
    "titles": {
      "en": "Baldur's Gate 3",
      "zh-CN": "博德之门 3",
      "zh-TW": "柏德之門 3",
      "ja": "バルダーズ・ゲート3",
      "ko": "발더스 게이트 3",
      "ru": "Baldur's Gate 3",
      "de": "Baldur's Gate 3",
      "es": "Baldur's Gate 3"
    },
    "aliases": [
      "博德之门3",
      "博德之门",
      "博德3",
      "bg3"
    ],
    "developer": "Larian Studios",
    "releaseYear": 2023,
    "genre": "CRPG / Turn-Based Tactics",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "Norbyte Script Extender 控制台黑窗 (回车即时执行)",
    "consoleEnableGuide": {
      "zh-CN": "1. 【下载与部署前置】下载最新版 Norbyte's BG3 Script Extender，解压得到 DWrite.dll 文件；\n2. 【放置主程序目录】将 DWrite.dll 复制放入《博德之门3》安装根目录的 bin\\ 文件夹下（与 bg3.exe 和 bg3_dx11.exe 位于同一级目录）；\n3. 【启用控制台黑窗】在 bin\\ 目录下新建一个文本文件并重命名为 ScriptExtenderSettings.json，用记事本打开填入 {\"CreateConsole\": true} 并保存；\n4. 【呼出与代码执行】启动游戏，屏幕旁会弹出一个 Script Extender 的控制台终端窗口；在控制台窗口内按一下回车键进入输入模式，把下列任意 Osi 函数指令粘贴进去再按回车执行，效果会直接作用在当前操控的角色身上。\n5. 【Patch 7 官方模组工坊说明】拉瑞安官方在 Patch 7 中内置了官方模组浏览器，本站整理的指令和精选 Mod 没有针对 Patch 7 及之后的版本逐一实测，装 Mod 前先看 Mod 页面写的支持版本。",
      "en": "1. Download Norbyte's BG3 Script Extender and extract DWrite.dll.\n2. Place DWrite.dll into 'Baldur's Gate 3\\bin\\' (same folder as bg3.exe).\n3. In bin\\, create ScriptExtenderSettings.json containing '{\"CreateConsole\": true}'.\n4. Launch the game; a Script Extender console terminal window will open alongside it. Press Enter in that window to enter input mode, then paste any Osi command below and press Enter — it runs against your currently controlled character.\n5. The commands and mods listed here were not individually tested on Patch 7 or later; check each mod page for the game versions it supports."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "增加金币 (100,000 金币)",
          "en": "Add 100,000 Gold"
        },
        "command": "Osi.AddGold(GetHostCharacter(), 100000)",
        "desc": "向背包增加 10 万金币，可用于购买装备和物资。",
        "source": "https://docs.baldursgate3.game/index.php?title=AddGold"
      },
      {
        "name": {
          "zh-CN": "获得夺心魔寄生虫标本 x30",
          "en": "Add 30 Illithid Parasites"
        },
        "command": "Osi.TemplateAddTo(\"1ec327be-3b7f-4502-9586-860e057e09ae\", GetHostCharacter(), 30)",
        "desc": "一次性获得 30 个夺心魔寄生虫标本，可用于解锁主角与队友的灵能异能。",
        "source": "https://bg3.wiki/wiki/Mind_Flayer_Parasite_Specimen"
      },
      {
        "name": {
          "zh-CN": "获得博德安的巨人杀手巨剑 (传奇双手巨剑)",
          "en": "Add Balduran's Giantslayer"
        },
        "command": "Osi.TemplateAddTo(\"7219fca3-5f41-43a0-8253-f4c09d8b6308\", GetHostCharacter(), 1)",
        "desc": "获得攻击伤害额外附加两倍力量调整值、并带有「巨人体型」技能的双手巨剑。",
        "source": "https://bg3.wiki/wiki/Balduran%27s_Giantslayer"
      },
      {
        "name": {
          "zh-CN": "获得地狱火全套胸甲 (21AC全职业免熟练)",
          "en": "Add Helldusk Armour"
        },
        "command": "Osi.TemplateAddTo(\"7ae705fd-1cfd-4482-a584-d2e68f9c1262\", GetHostCharacter(), 1)",
        "desc": "获得拉斐尔掉落的重甲，AC 21，任何职业穿戴都视为熟练，并对火焰伤害有抗性。",
        "source": "https://bg3.wiki/wiki/Helldusk_Armour"
      },
      {
        "name": {
          "zh-CN": "赋予常驻急速术 (HASTE)",
          "en": "Permanent Haste Buff"
        },
        "command": "Osi.ApplyStatus(GetHostCharacter(), \"HASTE\", -1)",
        "desc": "持续施加急速状态：每回合多一次动作、移动速度提升，且因手动施加不会到期陷入疲乏状态。",
        "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
      }
    ],
    "hasMods": true,
    "modInstallPath": "%LocalAppData%\\Larian Studios\\Baldur's Gate 3\\Mods\\",
    "mustHaveMods": [
      {
        "name": "Party Limit Begone",
        "category": "Gameplay",
        "desc": "将队伍人数上限提升至 16，可同时带上所有可招募的同伴",
        "url": "https://www.nexusmods.com/baldursgate3/mods/327"
      },
      {
        "name": "5e Spells",
        "category": "Content",
        "desc": "补充游戏未收录的官方桌面跑团法术",
        "url": "https://www.nexusmods.com/baldursgate3/mods/125"
      },
      {
        "name": "Bags Bags Bags",
        "category": "QoL",
        "desc": "药剂、卷轴、箭矢等物品自动归类整理背包",
        "url": "https://www.nexusmods.com/baldursgate3/mods/880"
      },
      {
        "name": "Native Camera Tweaks",
        "category": "Camera",
        "desc": "支持将镜头拉至平视的越肩第三人称视角",
        "url": "https://www.nexusmods.com/baldursgate3/mods/945"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Ctrl+Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Ctrl+Num 2",
        "action": "Infinite Movement/Actions/Spell Slots/…"
      },
      {
        "key": "Ctrl+Num 3",
        "action": "Items/Gold Won’t Decrease (物品/金币不减少)"
      },
      {
        "key": "Ctrl+Num 4",
        "action": "Ignore Weight/No Overburden (无视负重/不会超重)"
      },
      {
        "key": "Ctrl+Num 5",
        "action": "Infinite Exp (无限经验)"
      },
      {
        "key": "Ctrl+Num 6",
        "action": "Exp Multiplier (经验倍率)"
      },
      {
        "key": "Ctrl+Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Ctrl+Num 9",
        "action": "Minimum Roll Dice Target/Always Succeed"
      }
    ],
    "nexusStats": {
      "totalDownloads": "567.9M",
      "totalMods": "20,399",
      "checkedAt": "2026-11-20",
      "nexusDomain": "baldursgate3"
    },
    "consoleCategories": [
      {
        "category": "👑 核心生存与状态恢复 (Survival & Status Recovery)",
        "commands": [
          {
            "id": "bg3_apply_sanctuary",
            "name": {
              "zh-CN": "赋予常驻庇护术状态（免疫单体锁定攻击）",
              "en": "Permanent Sanctuary Buff"
            },
            "syntax_type": "lua_function",
            "code": "Osi.ApplyStatus(GetHostCharacter(), \"SANCTUARY\", -1)",
            "desc": "为主角施加永久生效的庇护术护盾，敌方无法将角色选为单体伤害目标，直至角色主动做出攻击。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
          },
          {
            "id": "bg3_resurrect",
            "name": {
              "zh-CN": "原地满血复生重生",
              "en": "Resurrect Character to Full HP"
            },
            "syntax_type": "lua_function",
            "code": "Osi.Resurrect(GetHostCharacter())",
            "desc": "当队伍角色不慎被推落悬崖或重伤暴毙时，立即在原地满血复活并重置全部生理状态。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=Resurrect"
          },
          {
            "id": "bg3_remove_downed",
            "name": {
              "zh-CN": "立即清除倒地重伤濒死异常状态",
              "en": "Remove Downed & Bleeding Status"
            },
            "syntax_type": "lua_function",
            "code": "Osi.RemoveStatus(GetHostCharacter(), \"DOWNED\")",
            "desc": "立即清除倒地、残废、流血等负面残疾 Debuff，使角色瞬间站立投入战斗。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=RemoveStatus"
          }
        ]
      },
      {
        "category": "🎯 复活与急救道具 (Revival Items)",
        "commands": [
          {
            "id": "bg3_spawn_revivify_scroll",
            "name": {
              "zh-CN": "复活卷轴 x10（无需长休即可复活队友）",
              "en": "Scroll of Revivify x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"c1c3e4fb-d68c-4e10-afdc-d4550238d50e\", GetHostCharacter(), 10)",
            "desc": "向背包添加 10 张复活卷轴，无需长休即可随时拉起倒下的战友。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Revivify"
          }
        ]
      },
      {
        "category": "💰 金币、营地补给与工具道具 (Gold, Camp Supplies & Tools)",
        "commands": [
          {
            "id": "bg3_add_gold_100k",
            "name": {
              "zh-CN": "增加 100,000 金币",
              "en": "Add 100,000 Gold"
            },
            "syntax_type": "lua_function",
            "code": "Osi.AddGold(GetHostCharacter(), 100000)",
            "desc": "向背包注入 10 万金币，可用于购买商店中的装备和物资。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=AddGold"
          },
          {
            "id": "bg3_add_gold_template",
            "name": {
              "zh-CN": "直接注入纯金币道具 (Gold Template x50,000)",
              "en": "Add 50,000 Gold Template"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"1c3c9c74-34a1-4685-989e-410dc080be6f\", GetHostCharacter(), 50000)",
            "desc": "通过模板 GUID 直接将 50000 金币装填入背包底层。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Gold"
          },
          {
            "id": "bg3_camp_supplies_pack",
            "name": {
              "zh-CN": "营地补给包 x50",
              "en": "Camp Supply Pack x50 (Full Rest Supply)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"398e7328-ce90-4c02-94a2-93341fac499a\", GetHostCharacter(), 50)",
            "desc": "每个补给包提供 40 点补给，50 个补给包足够进行 50 次完全长休，用于触发营地剧情与恢复法术位。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Supply_Pack"
          },
          {
            "id": "bg3_thieves_tools",
            "name": {
              "zh-CN": "高级盗贼工具 x30",
              "en": "Thieves' Tools x30"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"e32a200c-5b63-414d-ae57-00e7b38f125b\", GetHostCharacter(), 30)",
            "desc": "阿斯塔利昂撬锁专用的高阶工具，可用于打开上锁的箱子与房门。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Thieves%27_Tools"
          },
          {
            "id": "bg3_trap_disarm_tools",
            "name": {
              "zh-CN": "陷阱拆除工具包 x30",
              "en": "Trap Disarm Toolkit x30"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"22c74b5e-bef2-41b1-b9ed-f4acc766d4ee\", GetHostCharacter(), 30)",
            "desc": "用于拆除火球、落石、毒雾等陷阱，避免触发陷阱造成的伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Trap_Disarm_Toolkit"
          }
        ]
      },
      {
        "category": "🧠 夺心魔寄生虫与灵能 (Illithid Parasites & Powers)",
        "commands": [
          {
            "id": "bg3_illithid_parasites_30",
            "name": {
              "zh-CN": "夺心魔寄生虫标本 x30（用于解锁灵能异能）",
              "en": "Mind Flayer Parasite Specimen x30"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"1ec327be-3b7f-4502-9586-860e057e09ae\", GetHostCharacter(), 30)",
            "desc": "一次性获得 30 个夺心魔寄生虫标本，可用于解锁主角与队友的灵能异能（如灵能过载、强运不利、灵能反冲等）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Mind_Flayer_Parasite_Specimen"
          },
          {
            "id": "bg3_astral_tadpole",
            "name": {
              "zh-CN": "受星界感染的蝌蚪（解锁半夺心魔形态与飞行）",
              "en": "Astral-Touched Tadpole (Half-Illithid)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"4a82e6f2-839f-434e-addf-b07dd1578194\", GetHostCharacter(), 1)",
            "desc": "君主赠予的特殊蝌蚪，食用后角色变为半夺心魔形态，解锁三层外圈异能，并获得无消耗的自由飞行能力。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Astral-Touched_Tadpole"
          }
        ]
      },
      {
        "category": "🗡️ 传奇近战武器 (Legendary Melee Weapons)",
        "commands": [
          {
            "id": "bg3_balduran_giantslayer",
            "name": {
              "zh-CN": "博德安的巨人杀手巨剑 (传奇双手巨剑 - 力量加倍与巨化)",
              "en": "Balduran's Giantslayer (Legendary Greatsword)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"7219fca3-5f41-43a0-8253-f4c09d8b6308\", GetHostCharacter(), 1)",
            "desc": "安苏巨龙巢穴掉落的双手巨剑，攻击伤害额外增加等同于两倍力量调整值的加成，并自带「巨人体型」技能，使角色体型变大。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Balduran%27s_Giantslayer"
          },
          {
            "id": "bg3_nyrulna_trident",
            "name": {
              "zh-CN": "尼鲁纳三叉戟 (投掷武器 - 自动回手与雷鸣爆炸)",
              "en": "Nyrulna (Legendary Returning Trident)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"daf0be7f-87d9-448a-b94e-471ffec40ac5\", GetHostCharacter(), 1)",
            "desc": "马戏团剧情获得的三叉戟，投掷出去后会自动飞回手中，落地时造成范围 3d4 雷鸣伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Nyrulna"
          },
          {
            "id": "bg3_markoheshkir_staff",
            "name": {
              "zh-CN": "玛科赫什基法杖 (传奇法杖 - 免消耗施放法术)",
              "en": "Markoheshkir (Legendary Staff)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"7e39ad11-f8c3-421a-940c-05348c420c7d\", GetHostCharacter(), 1)",
            "desc": "拉玛吉斯高塔获得的法杖，使法术豁免难度和攻击掷骰 +1，并带有多重元素附魔，每场战斗可免费施放一次 6 环法术。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Markoheshkir"
          },
          {
            "id": "bg3_blood_of_lathander",
            "name": {
              "zh-CN": "洛山达之血钉头锤 (传奇钉头锤 - 致盲不死生物与自动复苏)",
              "en": "The Blood of Lathander (Legendary Mace)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"7b961f08-46c1-46b1-99bc-c59283831a0b\", GetHostCharacter(), 1)",
            "desc": "晨曦之神洛山达的圣物，范围 6 米内的不死生物与邪魔会被致盲；生命归零时自动回复生命而非倒地，并为附近队友回血。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/The_Blood_of_Lathander"
          },
          {
            "id": "bg3_silver_sword_astral",
            "name": {
              "zh-CN": "星界银剑 (传奇大剑 - 吉斯洋基人持有者专属加成)",
              "en": "Silver Sword of the Astral Plane"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"f01c3f5d-c542-420f-86c5-bdddf7819e29\", GetHostCharacter(), 1)",
            "desc": "传奇+3巨剑，基础伤害为 2d6+3 加力量调整值；若由吉斯洋基人（如莱埃泽尔）持有，则额外获得心灵伤害加成、魅惑免疫与多项豁免优势。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Silver_Sword_of_the_Astral_Plane"
          },
          {
            "id": "bg3_crimson_mischief",
            "name": {
              "zh-CN": "猩红恶意短剑 (传奇短剑)",
              "en": "Crimson Mischief (Legendary Shortsword)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"5961d027-75fd-4ad7-964c-8b786b5839fb\", GetHostCharacter(), 1)",
            "desc": "击败血腥奥林获得的短剑；主手攻击对生命值低于一半的目标追加 1d4 穿刺伤害，副手持握且攻击带有优势时追加 7 点穿刺伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Crimson_Mischief"
          },
          {
            "id": "bg3_bloodthirst_dagger",
            "name": {
              "zh-CN": "嗜血狂怒匕首 (传奇匕首 - 暴击率提升与反击)",
              "en": "Bloodthirst (Legendary Dagger)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"d90abf24-3c4e-4bbf-84aa-def05ca9962a\", GetHostCharacter(), 1)",
            "desc": "传奇+2匕首；主手持握时暴击所需点数降低 1 点，副手持握时近战命中会使目标易受穿刺伤害，且敌人攻击落空时可用反应发动反击。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Bloodthirst"
          },
          {
            "id": "bg3_duelist_prerogative",
            "name": {
              "zh-CN": "决斗者的特权细剑 (传奇细剑 - 额外反应与暴击加成)",
              "en": "Duelist's Prerogative (Legendary Rapier)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"d49bf05e-4f94-4860-bd8c-ae63dae811be\", GetHostCharacter(), 1)",
            "desc": "传奇细剑，副手空闲时额外获得一次反应机会，且掷骰 19 或 20 即视为暴击；命中敌人时可用反应追加等同熟练加值的坏死伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Duellist%27s_Prerogative"
          },
          {
            "id": "bg3_selune_spear_night",
            "name": {
              "zh-CN": "塞伦涅的黑夜之矛 (传奇长枪 - 黑暗视觉与感知优势)",
              "en": "Selûne's Spear of Night"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"2eeabe97-8f29-4f4f-827e-6cfcd8fd1779\", GetHostCharacter(), 1)",
            "desc": "影心救赎结局专属武器，攻击与伤害 +3，赋予黑暗视觉、感知检定与感知豁免优势，并可每次长休施放一次「月光束」和「月斑」。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Selûne%27s_Spear_of_Night"
          },
          {
            "id": "bg3_shar_spear_evening",
            "name": {
              "zh-CN": "莎尔的暮色之矛 (传奇长枪 - 黑暗免疫与遮蔽加成)",
              "en": "Shar's Spear of Evening"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"61f31bf6-47ec-41e1-9385-2f6c26facc87\", GetHostCharacter(), 1)",
            "desc": "黑夜法官专属武器，佩戴者免疫致盲并可在魔法黑暗中视物，对处于隐蔽状态的目标攻击额外造成 1d6 伤害；可每回合施放一次「莎尔的黑暗」法术。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Shar%27s_Spear_of_Evening"
          }
        ]
      },
      {
        "category": "🏹 传奇远程武器与特殊箭矢 (Legendary Ranged Weapons & Ammo)",
        "commands": [
          {
            "id": "bg3_gontr_mael",
            "name": {
              "zh-CN": "冈特·耶尔长弓 (传奇长弓 - 命中附加效果与急速术)",
              "en": "Gontr Mael (Legendary Longbow)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"7e81bb6a-f465-4fe9-b1db-7ce6198246ba\", GetHostCharacter(), 1)",
            "desc": "击败钢铁巨人获得的传奇+3长弓；bg3.wiki 标注其武器类型为长弓（而非原目录所写的重弩）。命中有概率对目标施加「发光光辉」，并可每次长休使用一次「天界急速术」获得急速状态。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Gontr_Mael"
          },
          {
            "id": "bg3_the_dead_shot",
            "name": {
              "zh-CN": "致命一击长弓 (暴击掷骰减少1点与熟练项双倍附加)",
              "en": "The Dead Shot (Legendary Longbow)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"269b2b03-aaaf-4635-98e2-e9b32dab5ffa\", GetHostCharacter(), 1)",
            "desc": "将暴击所需骰值降低 1 点（可叠加，影响全部攻击），并使用该弓进行远程攻击时熟练加值翻倍。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/The_Dead_Shot"
          },
          {
            "id": "bg3_titanstring_bow",
            "name": {
              "zh-CN": "泰坦弦弓 (将力量调整值附加于远程伤害)",
              "en": "Titanstring Bow"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"13236988-83df-4bf2-8005-b4ac31f21ff4\", GetHostCharacter(), 1)",
            "desc": "长弓在敏捷加成之外，额外将力量调整值加入每次远程攻击伤害，可配合力量增益药水提升输出。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Titanstring_Bow"
          },
          {
            "id": "bg3_arrows_many_targets",
            "name": {
              "zh-CN": "弹射箭 x30 (命中后弹射至最多 3 个额外目标)",
              "en": "Arrow of Many Targets x30"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"b11b3f7f-d8ec-41db-93b9-24474aea31e3\", GetHostCharacter(), 30)",
            "desc": "射中目标后会弹射，额外命中附近最多 3 个目标（弹射伤害为武器伤害的一半）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Arrow_of_Many_Targets"
          },
          {
            "id": "bg3_arrows_slaying_dragon",
            "name": {
              "zh-CN": "屠龙箭 x10 (对巨龙双倍伤害)",
              "en": "Arrow of Dragon Slaying x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"437835b4-0d13-47b7-8aca-5da4f948783b\", GetHostCharacter(), 10)",
            "desc": "只能用于攻击巨龙，命中巨龙时造成两倍武器伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Arrow_of_Dragon_Slaying"
          }
        ]
      },
      {
        "category": "🛡️ 传奇护甲与地狱火套装 (Legendary Armour & Helldusk Set)",
        "commands": [
          {
            "id": "bg3_helldusk_armor",
            "name": {
              "zh-CN": "地狱火胸甲 (传奇重甲 - AC 21，全职业免熟练要求)",
              "en": "Helldusk Armour (AC 21 Legendary)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"7ae705fd-1cfd-4482-a584-d2e68f9c1262\", GetHostCharacter(), 1)",
            "desc": "希望之邸拉斐尔处获得的重甲，护甲等级 21，任何职业穿戴都视为熟练；对火焰伤害有抗性且不会被点燃，并减少所受到的一切伤害 3 点。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Helldusk_Armour"
          },
          {
            "id": "bg3_helldusk_helmet",
            "name": {
              "zh-CN": "地狱火头盔 (免疫暴击、黑暗视觉与法术豁免加值)",
              "en": "Helldusk Helmet"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"1c198060-6b6a-41c5-82ce-a3d3c3d76404\", GetHostCharacter(), 1)",
            "desc": "佩戴后攻击者无法对佩戴者造成暴击，对法术豁免检定 +2，并获得不受黑暗影响的黑暗视觉，同时附带「灼热凝视」法术。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Helldusk_Helmet"
          },
          {
            "id": "bg3_helldusk_gloves",
            "name": {
              "zh-CN": "地狱火手套 (武器附加火焰伤害，空手附加坏死伤害)",
              "en": "Helldusk Gloves"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"ad219a90-ab3d-4821-8206-011293f5837b\", GetHostCharacter(), 1)",
            "desc": "武器攻击附带额外 1d6 火焰伤害，空手攻击附加 1d6 坏死伤害并可能施加流血。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Helldusk_Gloves"
          },
          {
            "id": "bg3_helldusk_boots",
            "name": {
              "zh-CN": "地狱火靴子 (免疫强制位移与部分困难地形)",
              "en": "Helldusk Boots"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"bc82f909-ade5-4ada-9b94-cec7ca1d4a68\", GetHostCharacter(), 1)",
            "desc": "佩戴后不会被敌方效果强制击退或移动，并免疫熔岩、泥浆、藤蔓、蛛网等困难地形的减速效果；另附带「地狱爬行」瞬移技能，落地造成范围火焰伤害。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Helldusk_Boots"
          },
          {
            "id": "bg3_helm_of_balduran",
            "name": {
              "zh-CN": "博德安的头盔 (每回合回复生命与免疫暴击)",
              "en": "Helm of Balduran"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"0a64283a-1fc4-45cd-9e5e-f463f6b762ea\", GetHostCharacter(), 1)",
            "desc": "博德之门创始人留下的头盔，提供 AC 和豁免 +1，战斗中每回合开始恢复 2 点生命，并使佩戴者免疫暴击和大部分致晕效果（部分特殊致晕来源除外）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Helm_of_Balduran"
          },
          {
            "id": "bg3_viconia_shield",
            "name": {
              "zh-CN": "维康尼亚的行走要塞 (传奇盾牌 - +3AC 与反击效果)",
              "en": "Viconia's Walking Fortress (Legendary Shield)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"4f313dde-14bb-43a2-abdd-07b2eb38b33a\", GetHostCharacter(), 1)",
            "desc": "击败维康尼亚获得的盾牌，提供 +3 护甲等级与对抗法术的豁免优势；被近战攻击命中时可用反应造成力场伤害并尝试将敌人击倒在地。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Viconia%27s_Walking_Fortress"
          },
          {
            "id": "bg3_bhaalist_armour",
            "name": {
              "zh-CN": "巴尔信徒护甲 (周围敌人穿刺伤害易伤光环)",
              "en": "Bhaalist Armour (Aura of Murder)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"443b2caf-8d36-42cf-b389-d774229ed18c\", GetHostCharacter(), 1)",
            "desc": "刺客/弓手向流派防具，使周围 3 米内非穿刺免疫的敌人穿刺伤害翻倍，并获得 +2 先攻加值。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Bhaalist_Armour"
          },
          {
            "id": "bg3_vest_soul_rejuvenation",
            "name": {
              "zh-CN": "灵魂复苏胸甲 (AC+2，法术豁免回血与反击)",
              "en": "Vest of Soul Rejuvenation"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"1c69a87e-9136-4e13-90af-c0f02d0fc81f\", GetHostCharacter(), 1)",
            "desc": "防具提供 AC+2，法术豁免成功时回复 1d4 生命值；敌人近战攻击落空时可用反应发动一次徒手反击。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Vest_of_Soul_Rejuvenation"
          }
        ]
      },
      {
        "category": "💍 传奇首饰与戒指 (Legendary Rings & Amulets)",
        "commands": [
          {
            "id": "bg3_amulet_greater_health",
            "name": {
              "zh-CN": "高等健康护符 (体质设为 23 点)",
              "en": "Amulet of Greater Health (Con 23)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"5ed63342-30c9-456d-9a57-a88c8596c0c9\", GetHostCharacter(), 1)",
            "desc": "若佩戴者当前体质低于 23，会将其体质属性设为 23 点（体质已达到或超过 23 时无效），从而提高生命值上限。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Amulet_of_Greater_Health"
          },
          {
            "id": "bg3_gauntlets_hill_giant",
            "name": {
              "zh-CN": "山丘巨人力量手套 (力量设为 23 点)",
              "en": "Gauntlets of Hill Giant Strength (Str 23)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"9481aa27-ce9c-414c-84ff-5e974fd64d89\", GetHostCharacter(), 1)",
            "desc": "若佩戴者当前力量低于 23，会将其力量属性设为 23 点（力量已达到或超过 23 时无效）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Gauntlets_of_Hill_Giant_Strength"
          },
          {
            "id": "bg3_ring_regeneration",
            "name": {
              "zh-CN": "再生之戒 (战斗中每回合回复 1d4 生命值)",
              "en": "Ring of Regeneration"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"d6ee2594-7373-4fed-a167-f9d95cb4ecfd\", GetHostCharacter(), 1)",
            "desc": "洛若坎出售的戒指，战斗中每回合开始时恢复 1d4 生命值（非战斗状态下无效，角色倒地时也不会触发）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Ring_of_Regeneration"
          },
          {
            "id": "bg3_risky_ring",
            "name": {
              "zh-CN": "风险之戒 (攻击掷骰优势，但豁免检定劣势)",
              "en": "Risky Ring (All Attack Rolls Advantage)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"6fa51fb6-0c99-4e2e-bf3c-f4fe18fd64a7\", GetHostCharacter(), 1)",
            "desc": "佩戴后所有攻击掷骰获得优势，但豁免检定会因此获得劣势，是有取舍的戒指。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Risky_Ring"
          },
          {
            "id": "bg3_ring_free_action",
            "name": {
              "zh-CN": "自由行动之戒 (免疫麻痹、束缚与困难地形)",
              "en": "Ring of Free Action"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"50379f58-7892-44cb-be6e-146a60070055\", GetHostCharacter(), 1)",
            "desc": "佩戴后免疫麻痹、束缚（Restrained）以及困难地形的减速效果，但不能免疫冰面、油脂等打滑效果。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Ring_of_Free_Action"
          },
          {
            "id": "bg3_killer_sweetheart",
            "name": {
              "zh-CN": "杀手的甜心戒指 (击杀后下一次攻击必定暴击)",
              "en": "Killer's Sweetheart"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"2f2d4bf3-6a14-43f5-81fe-e14aa9871215\", GetHostCharacter(), 1)",
            "desc": "击杀敌人后触发，下一次武器攻击必定暴击，每次长休只能触发一次。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Killer%27s_Sweetheart"
          }
        ]
      },
      {
        "category": "📜 全职业 6 环魔法卷轴 (Level 6 Scrolls)",
        "commands": [
          {
            "id": "bg3_scroll_globe_invulnerability",
            "name": {
              "zh-CN": "Globe of Invulnerability 卷轴 x10（法术无效结界）",
              "en": "Scroll of Globe of Invulnerability x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"8d4c06d1-e504-49b0-a4fa-5179ab717f1e\", GetHostCharacter(), 10)",
            "desc": "释放后在范围内形成结界，范围内生物免疫 5 环及以下的法术效果（不阻挡武器攻击等非法术伤害）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Globe_of_Invulnerability"
          },
          {
            "id": "bg3_scroll_disintegrate",
            "name": {
              "zh-CN": "解离术卷轴 x10 (10d6+40 点力场伤害)",
              "en": "Scroll of Disintegrate x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"3f737706-57ca-45e6-b0d1-45238da76329\", GetHostCharacter(), 10)",
            "desc": "对单个目标造成 10d6+40 点力场伤害，若目标生命降至 0，会化为灰烬，无法用常规方式复活。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Disintegrate"
          },
          {
            "id": "bg3_scroll_chain_lightning",
            "name": {
              "zh-CN": "链状闪电卷轴 x10 (10d8 点闪电伤害，可连锁 3 个目标)",
              "en": "Scroll of Chain Lightning x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"13105f7d-55fa-4292-abfe-b9d80054b48e\", GetHostCharacter(), 10)",
            "desc": "对目标及最多 3 个额外目标造成 10d8 点闪电伤害（豁免成功减半），若目标处于潮湿状态伤害会进一步提高。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Chain_Lightning"
          },
          {
            "id": "bg3_scroll_sunbeam",
            "name": {
              "zh-CN": "阳光术卷轴 x10 (范围光耀伤害，可连续发射)",
              "en": "Scroll of Sunbeam x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"049d70c4-7ea3-4b6c-af6f-44dab7813a89\", GetHostCharacter(), 10)",
            "desc": "召唤光耀射线对范围内生物造成伤害并可能致盲，不死生物与软泥怪的豁免判定处于劣势；发动后可在后续回合免费重新发射，无需消耗额外法术位。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Sunbeam"
          },
          {
            "id": "bg3_scroll_freezing_sphere",
            "name": {
              "zh-CN": "奥提路克冰封球卷轴 x10 (10d6 点范围冰冷伤害)",
              "en": "Scroll of Otiluke's Freezing Sphere x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"74d0e4f0-de97-4097-a7e7-f5759a375c81\", GetHostCharacter(), 10)",
            "desc": "在目标点引发范围冰爆，造成 10d6 点冰冷伤害，并会将接触到的水面冻结成冰面。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Scroll_of_Otiluke%27s_Freezing_Sphere"
          }
        ]
      },
      {
        "category": "🧪 灵药与药剂 (Elixirs & Potions)",
        "commands": [
          {
            "id": "bg3_elixir_cloud_giant",
            "name": {
              "zh-CN": "云巨人力量灵药 x20 (力量设为 27 点，直至长休)",
              "en": "Elixir of Cloud Giant Strength x20 (Str 27)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"e6490cc8-7f81-4aac-95e8-a58ce5e88a31\", GetHostCharacter(), 20)",
            "desc": "饮用后将力量属性设为 27 点，效果持续至下次长休（投掷命中时效果持续 10 回合）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Elixir_of_Cloud_Giant_Strength"
          },
          {
            "id": "bg3_elixir_bloodlust",
            "name": {
              "zh-CN": "嗜血灵药 x20 (每回合首次击杀获得额外动作与临时生命)",
              "en": "Bloodlust Elixir x20 (Extra Action on Kill)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"45a775f8-2cf9-440d-b9eb-4ee5f17efca8\", GetHostCharacter(), 20)",
            "desc": "效果持续至下次长休；每回合首次击杀敌人后，获得一个额外动作和 5 点临时生命值（击晕不触发）。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Elixir_of_Bloodlust"
          },
          {
            "id": "bg3_potion_angelic_slumber",
            "name": {
              "zh-CN": "天使轻眠药水 x10（睡 2 回合后获得长休效果）",
              "en": "Potion of Angelic Slumber x10"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"4d801c1a-691e-47c8-88e7-78367b4e2c8e\", GetHostCharacter(), 10)",
            "desc": "饮用后睡眠 2 回合，醒来时获得长休效果；睡眠被打断则不生效。据 bg3.wiki，部分需要长休恢复的能力不会被它恢复。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Potion_of_Angelic_Slumber"
          },
          {
            "id": "bg3_potion_speed",
            "name": {
              "zh-CN": "极速药水 x20 (获得加速术 - 额外动作与AC+2)",
              "en": "Potion of Speed x20 (Haste)"
            },
            "syntax_type": "lua_function",
            "code": "Osi.TemplateAddTo(\"ad9f3f24-d755-48b6-aa7b-c34da068209f\", GetHostCharacter(), 20)",
            "desc": "饮用后进入 3 回合急速状态：每回合多一次动作、移动速度 +9 米、AC+2，并对敏捷豁免有优势；效果结束后会陷入疲乏状态，下回合无法行动。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://bg3.wiki/wiki/Potion_of_Speed"
          }
        ]
      },
      {
        "category": "⏱️ 状态增益：急速、飞行与移动 (Status Buffs: Haste, Flight & Movement)",
        "commands": [
          {
            "id": "bg3_apply_haste",
            "name": {
              "zh-CN": "赋予常驻急速术（HASTE）",
              "en": "Permanent Haste Buff"
            },
            "syntax_type": "lua_function",
            "code": "Osi.ApplyStatus(GetHostCharacter(), \"HASTE\", -1)",
            "desc": "为主角施加持续生效的急速状态：每回合可额外执行一次动作，移动速度与敏捷豁免获得提升，且因手动施加不会到期触发急速结束后的疲乏状态。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
          },
          {
            "id": "bg3_apply_fly",
            "name": {
              "zh-CN": "赋予常驻飞行状态 (FLY)",
              "en": "Permanent Fly Buff"
            },
            "syntax_type": "lua_function",
            "code": "Osi.ApplyStatus(GetHostCharacter(), \"FLY\", -1)",
            "desc": "为主角施加飞行状态，可自由飞越地形与高低差，无需走楼梯或跳跃。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
          },
          {
            "id": "bg3_apply_see_invis",
            "name": {
              "zh-CN": "赋予常驻识破隐形状态",
              "en": "Permanent See Invisibility"
            },
            "syntax_type": "lua_function",
            "code": "Osi.ApplyStatus(GetHostCharacter(), \"SEE_INVISIBILITY\", -1)",
            "desc": "为主角施加识破隐形状态，使其能看见附近范围内隐形的敌人。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
          },
          {
            "id": "bg3_apply_longstrider",
            "name": {
              "zh-CN": "赋予常驻大步奔行 (移动距离大幅提升)",
              "en": "Permanent Longstrider"
            },
            "syntax_type": "lua_function",
            "code": "Osi.ApplyStatus(GetHostCharacter(), \"LONGSTRIDER\", -1)",
            "desc": "每回合移动力增加 3 米，战术位移与跑图探路更加迅捷敏锐。",
            "framework_required": "BG3 Script Extender (Norbyte)",
            "source": "https://docs.baldursgate3.game/index.php?title=ApplyStatus"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "bg3-script-extender",
        "title": "BG3 Script Extender (bg3se)",
        "author": "Norbyte",
        "category": "核心底层工具 (Core Utility / Framework)",
        "desc": "博德之门3的底层模组框架，通过劫持 DWrite.dll 开启游戏内置的 Osiris 控制台，是许多高级 Mod 运行所需的前置库。",
        "dependencies": [
          "None"
        ],
        "installPath": "Baldur's Gate 3\\bin\\",
        "installSteps": [
          "1. 下载解压得到 DWrite.dll 文件；",
          "2. 直接复制放入 Baldur's Gate 3\\bin\\ 目录（与 bg3.exe 同级）；",
          "3. 在 bin 目录新建 ScriptExtenderSettings.json，写入 {\"CreateConsole\": true} 即可开机自动弹窗呼出命令控制台。"
        ],
        "isDirect": false,
        "nexusUrl": "https://github.com/Norbyte/bg3se"
      },
      {
        "id": "improved-ui",
        "title": "ImpUI (ImprovedUI)",
        "author": "AlanaSP ShinyHobo Djmr Zee and bibsan",
        "category": "界面增强 (UI / QoL)",
        "desc": "解除捏脸、背包与战斗界面的布局限制，支持 21:9 / 32:9 宽屏分辨率，并修复部分 Mod 导致的对话黑框与捏脸滑条重叠问题。",
        "dependencies": [
          "None"
        ],
        "installPath": "%LocalAppData%\\Larian Studios\\Baldur's Gate 3\\Mods\\",
        "installSteps": [
          "1. 下载 ImprovedUI.pak 并放入 LocalAppData 模组目录；",
          "2. 使用官方 Patch 7 模组管理器或 BG3 Mod Manager 激活并置于加载顺序顶端。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/366",
        "version": "2.1.0.82",
        "downloads": "8.3M",
        "endorsements": "89.9K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "party-limit-begone",
        "title": "Party Limit Begone",
        "author": "Sildur",
        "category": "玩法规则 (Gameplay / Party)",
        "desc": "将联机人数上限提升至 8 人，单人战役的队伍人数上限提升至 16 人，可让所有同伴（影心、阿斯代伦、卡菈克、盖尔、莱埃泽尔等）同时随队。",
        "dependencies": [
          "None"
        ],
        "installPath": "Baldur's Gate 3\\bin\\ 与 Mods 目录",
        "installSteps": [
          "1. 将压缩包中的 Mods 文件夹与 bin 文件夹直接解压覆盖到《博德之门3》安装根目录；",
          "2. 进入游戏即可直接在营地招募所有伙伴入队。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/327",
        "version": "3.5",
        "downloads": "2.9M",
        "endorsements": "43.5K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "5e-spells",
        "title": "5e Spells",
        "author": "Celes",
        "category": "法术与战斗 (Spells / Combat)",
        "desc": "将龙与地下城第五版规则书中拉瑞安未采用的 100 余个法术（如绿色火焰之刃、寒冰之触、闪电箭、心灵尖刺等）添加到全部职业的法术列表中，并参考官方数值进行平衡。",
        "dependencies": [
          "ImprovedUI"
        ],
        "installPath": "%LocalAppData%\\Larian Studios\\Baldur's Gate 3\\Mods\\",
        "installSteps": [
          "1. 将 5eSpells.pak 放入 Mods 目录；",
          "2. 使用模组管理器导出活动加载顺序。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/125",
        "version": "2.4.3.0",
        "downloads": "4.2M",
        "endorsements": "44.4K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "native-camera-tweaks",
        "title": "Native Camera Tweaks",
        "author": "Ershin",
        "category": "镜头视角 (Camera / Immersion)",
        "desc": "解除原版镜头俯仰角被限制在 45 度以内的限制，可将镜头下压至接近水平视角，实现越肩第三人称视角。",
        "dependencies": [
          "BG3 Script Extender"
        ],
        "installPath": "Baldur's Gate 3\\bin\\NativeMods\\",
        "installSteps": [
          "1. 确保已安装 BG3 Script Extender；",
          "2. 将 NativeCameraTweaks.dll 与 .ini 放入 bin\\NativeMods\\ 目录；",
          "3. 游戏中滚动鼠标滚轮即可调整镜头俯仰角度。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/945",
        "version": "2.4.5",
        "downloads": "2.4M",
        "endorsements": "31.4K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "wasd-character-movement",
        "title": "WASD Character Movement",
        "author": "Ch4nKyy",
        "category": "操控手感 (Controls / Movement)",
        "desc": "使用键盘 WASD 键直接控制角色移动，替代鼠标点地寻路；配合 Native Camera Tweaks 可实现越肩第三人称视角的操控方式。",
        "dependencies": [
          "Native Camera Tweaks"
        ],
        "installPath": "Baldur's Gate 3\\bin\\NativeMods\\",
        "installSteps": [
          "1. 将 wasd.dll 与 wasd.ini 放入 bin\\NativeMods 目录；",
          "2. 游戏中按 CapsLock 键可在鼠标点击模式与键盘直控模式间切换。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/781",
        "version": "1.9.9",
        "downloads": "2.2M",
        "endorsements": "26.7K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "tavs-hair-salon",
        "title": "Tav's Hair Salon",
        "author": "Toarie",
        "category": "外观美化 (Visuals / Character Creation)",
        "desc": "为人类、精灵、半精灵、卓尔、提夫林等种族的男女角色新增数十款长发、辫发与发饰造型，可在捏脸界面中选择。",
        "dependencies": [
          "ImprovedUI"
        ],
        "installPath": "%LocalAppData%\\Larian Studios\\Baldur's Gate 3\\Mods\\",
        "installSteps": [
          "1. 将 Tavs_Hair_Salon.pak 放入 Mods 目录；",
          "2. 在创建角色或魔镜捏脸时直接选择全新发型序号。"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/baldursgate3/mods/213",
        "version": "2.0.0.0",
        "downloads": "4.0M",
        "endorsements": "62.8K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1086940,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/baldurs-gate-3-trainer/",
      "version": "v4.1.1",
      "optionsCount": 21,
      "lastUpdated": "2025-04-16",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "无敌模式 (God Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "物品/金币不减少 (Items/Gold Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无视负重/不会超重 (Ignore Weight/No Overburden)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 5",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "Infinite Movement/Actions/Spell Slots/…"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Minimum Roll Dice Target/Always Succeed"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "同伴好感满值 (Max Companions Approval)"
            },
            {
              "key": "Alt+Num 1",
              "action": "力量 (Strength)"
            },
            {
              "key": "Alt+Num 2",
              "action": "敏捷 (Dexterity)"
            },
            {
              "key": "Alt+Num 3",
              "action": "体质 (Constitution)"
            },
            {
              "key": "Alt+Num 4",
              "action": "智力 (Intelligence)"
            },
            {
              "key": "Alt+Num 5",
              "action": "感知 (Wisdom)"
            },
            {
              "key": "Alt+Num 6",
              "action": "魅力 (Charisma)"
            },
            {
              "key": "Alt+Num 7",
              "action": "力量 (Strength)"
            },
            {
              "key": "Alt+Num 8",
              "action": "敏捷 (Dexterity)"
            },
            {
              "key": "Alt+Num 9",
              "action": "体质 (Constitution)"
            },
            {
              "key": "Alt+Num 0",
              "action": "智力 (Intelligence)"
            },
            {
              "key": "Alt+Num .",
              "action": "感知 (Wisdom)"
            },
            {
              "key": "Alt+Num +",
              "action": "魅力 (Charisma)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "latestPatch": "Patch 7 (官方内置模组管理器与全新邪恶结局更新)",
    "verifiedPatch": "Patch 7（未实测）",
    "radarSecretCode": "老L单机888",
    "pitfallNote": {
      "title": "老L避坑笔记 (博德之门3 Patch 7)",
      "tips": [
        "【Script Extender 控制台】：Patch 7 有了官方模组管理器，但控制台还是要靠 Norbyte 的 Script Extender。它默认开着 EnableAchievements，就是用来恢复装 Mod 后的成就的；用控制台具体会不会影响成就没有人核实过，执行前先存档。",
        "【长休不用囤太多补给】：长休 (Long Rest) 只要凑够 40 点营地补给 (Camp Supplies) 就会触发——一份 Supply Pack 本身就有 40 点；战术难度 (Tactician) 门槛是 80 点，自定义难度最高到 120 点。凑够门槛后全队就会回满生命值和法术位，补给囤得比门槛还多也不会有额外效果。",
        "【队友好感时机】：BG3 官方 Osiris 文档里没有 SetAttitude 这个改好感度的函数——Attitude 管的是 NPC 交易价格，队友好感用的是 ChangeApprovalRating。建议在第一章营地初次对话后再用它改好感，比较容易触发影心、阿斯代伦、盖尔等人的好感剧情，也能避开剧情好感上限卡住的情况。执行前先存档。"
      ]
    },
    "scenarioBundles": [],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】博德之门3 Script Extender 控制台开关\necho ========================================================\necho   【老L·单机避坑局】博德之门3 Script Extender 控制台开关脚本\necho   在 bin\\ScriptExtenderSettings.json 里打开 CreateConsole；改之前另存 .bak\necho ========================================================\necho.\n\nset \"BIN_DIR=\"\nif exist \"bin\\bg3.exe\" set \"BIN_DIR=bin\"\nif not defined BIN_DIR if exist \"bg3.exe\" set \"BIN_DIR=.\"\n\nif not defined BIN_DIR (\n    echo [!] 当前目录下没有 bin\\bg3.exe，脚本什么都没改。\n    echo     请把本脚本放到《博德之门3》游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\nif not exist \"%BIN_DIR%\\DWrite.dll\" (\n    echo [!] %BIN_DIR% 下没有 DWrite.dll：Script Extender 可能还没装，装好以后这个设置才起作用。\n)\n\nset \"CFG_FILE=%BIN_DIR%\\ScriptExtenderSettings.json\"\nif exist \"%CFG_FILE%\" (\n    copy /y \"%CFG_FILE%\" \"%CFG_FILE%.bak\" >nul\n    echo [+] 原来的 ScriptExtenderSettings.json 已另存为 ScriptExtenderSettings.json.bak\n)\n\necho {\"CreateConsole\": true}>\"%CFG_FILE%\"\necho [+] 已写入 %CFG_FILE%：CreateConsole = true\necho     原文件里的其它设置会被清掉，要用就从 .bak 拷回来。\necho.\necho ========================================================\necho  [i] 启动游戏时会多出一个 Script Extender 控制台窗口。\necho      在窗口里先按回车进入输入模式，再粘贴指令、回车执行。\necho      设置文件放在 bin 目录，依据是 Norbyte/bg3se 官方 README 的配置项说明表。\necho      脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "yellow",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "latestSteamPatch": "Hotfix #36 Now Live!",
    "steamBuildId": "25605617",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "风灵月影修改器最后更新于 2025-04-16，早于 Steam 当前版本（2026-09-29，build 25605617），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "更新（含热修）后 Script Extender 常要作者跟进，等它适配后再玩依赖它的 Mod。",
    "lastUpdated": "2026-10-24",
    "heatTier": "solar",
    "radarReason": "trainer-behind",
    "steamBuildUpdatedAt": "2026-09-29T14:55:18Z",
    "radarFramework": {
      "name": "BG3 Script Extender",
      "url": "https://github.com/Norbyte/bg3se"
    },
    "radarAdvice": {
      "zh-CN": "更新（含热修）后 Script Extender 常要作者跟进，等它适配后再玩依赖它的 Mod。",
      "en": "Even hotfixes can break Script Extender; wait for it to support the new version before using mods that need it."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1827626365770693"
  },
  {
    "id": "elden-ring",
    "rank": 5,
    "title": "Elden Ring",
    "titles": {
      "en": "Elden Ring",
      "zh-CN": "艾尔登法环",
      "zh-TW": "艾爾登法環",
      "ja": "エルデンリング",
      "ko": "엘든 링",
      "ru": "Elden Ring",
      "de": "Elden Ring",
      "es": "Elden Ring"
    },
    "aliases": [
      "老头环",
      "法环",
      "艾尔登",
      "艾尔登法环",
      "黄金树",
      "黄金树幽影",
      "elden",
      "eldenring"
    ],
    "developer": "FromSoftware",
    "releaseYear": 2022,
    "genre": "Action RPG / Open World Soulslike",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字终端 (采用 ModEngine2 离线引导 + The Grand Archives CT 表 / FLiNG 修改器)",
    "consoleEnableGuide": {
      "zh-CN": "【离线启动指南（只在单机离线用）】\n1. 方案一 (ModEngine2 免修改文件)：解压 ModEngine2，将模组放入 /mod 目录，直接双击 launchmod_eldenring.bat 启动，这样启动不加载 EAC，只能离线玩；别带着改过的游戏或存档上线。\n2. 方案二 (替换引导)：进入游戏根目录 Game/，将原版 start_protected_game.exe 重命名为 .bak，将 eldenring.exe 复制一份并重命名为 start_protected_game.exe，新建文本文件 steam_appid.txt 写入 1245620，启动后只能离线玩。\n3. 方案三 (无缝联机 Seamless Co-op)：该模组使用独立的 .co2 存档，走自己的联机方式、不连官方匹配服务器。它是第三方 Mod，会不会被封号没有人能担保。",
      "en": "EAC Offline Bypass & ModEngine2 Launch Guide: Launch via launchmod_eldenring.bat or rename start_protected_game.exe and place steam_appid.txt (1245620) to start without Easy Anti-Cheat (offline only). Never take a modded game or save online; nothing here can guarantee you won't be banned."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "<SteamLibrary>/steamapps/common/ELDEN RING/Game/mod/",
    "mustHaveMods": [
      {
        "name": "Elden Ring Seamless Co-op",
        "category": "Multiplayer",
        "desc": "与好友联机推进全程剧情、骑乘灵马，且不会因死亡被遣返回单人世界",
        "url": "https://github.com/yuiamoroll/EldenRingSeamlessCoopRelease"
      },
      {
        "name": "Elden Ring Ultrawide Fix (TechieW) + Elden Ring Automatic FPS Unlocker (Apollo_2040)",
        "category": "Performance",
        "desc": "突破 60 帧锁定，支持 21:9 带鱼屏原生渲染",
        "url": "https://www.nexusmods.com/eldenring/mods/7870"
      },
      {
        "name": "Pause the game",
        "category": "QoL",
        "desc": "按 P 键暂停游戏，适合中途离开时使用",
        "url": "https://www.nexusmods.com/eldenring/mods/43"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite FP (无限专注值 (FP))"
      },
      {
        "key": "Num 4",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 5",
        "action": "Zero Weight (零重量)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Item Usage (物品无限使用)"
      },
      {
        "key": "Num 7",
        "action": "100% Drop Rate (100% 掉落率)"
      },
      {
        "key": "Num 8",
        "action": "Stealth Mode (隐身模式)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "mod_seamless_coop",
        "title": "Elden Ring Seamless Co-op",
        "author": "yuiamoroll",
        "category": "多人联机 (Multiplayer)",
        "desc": "联机模组，移除了击败 Boss 后被遣返回单人世界的限制，支持全图联机、死亡后围观队友复活、共乘灵马，使用独立的 .co2 存档，不连接官方匹配服务器（第三方 Mod，存在导致封号的风险）。",
        "dependencies": [
          "None (自带独立引导器)"
        ],
        "installPath": "<GameRoot>/Game/ersc/",
        "installSteps": [
          "解压 SeamlessCoop.zip 得到 ersc 文件夹与 launch_elden_ring_seamlesscoop.exe",
          "将上述文件复制进游戏目录 Game/ 下",
          "用记事本打开 Game/ersc/ersc_settings.ini，在 cooppassword = 后面输入你和队友约定的联机密码",
          "双击 launch_elden_ring_seamlesscoop.exe 启动游戏，进入游戏后使用道具栏中的【小人偶】进行联机"
        ],
        "isDirect": true,
        "nexusUrl": "https://github.com/yuiamoroll/EldenRingSeamlessCoopRelease",
        "version": "v2.0.3",
        "downloadUrl": "https://github.com/yuiamoroll/EldenRingSeamlessCoopRelease/releases/download/v2.0.3/_ersc_release_2_0_3.zip",
        "downloadFilename": "_ersc_release_2_0_3.zip"
      },
      {
        "id": "mod_modengine2",
        "title": "ModEngine2",
        "author": "soulsmods",
        "category": "框架 / 前置 (Core Framework)",
        "desc": "用于加载各类 Mod 资源（如 .dcx、.param、regulation.bin 等）而无需解包游戏文件，自带不加载 EAC 的离线启动方式，不修改游戏原始文件。",
        "dependencies": [
          "Microsoft Visual C++ 2015-2022 Redistributable"
        ],
        "installPath": "<GameRoot>/ModEngine2/",
        "installSteps": [
          "解压 ModEngine2 压缩包到任意纯英文路径 (推荐放到游戏根目录下)",
          "将下载的武器、服装或平衡性 Mod 解压后扔进 ModEngine2/mod/ 文件夹中",
          "双击运行 launchmod_eldenring.bat 启动游戏（不加载 EAC，只能离线玩）。"
        ],
        "isDirect": true,
        "nexusUrl": "https://github.com/soulsmods/ModEngine2",
        "version": "release-2.1.0",
        "downloadUrl": "https://github.com/soulsmods/ModEngine2/releases/download/release-2.1.0/ModEngine-2.1.0.0-win64.zip",
        "downloadFilename": "ModEngine-2.1.0.0-win64.zip"
      },
      {
        "id": "mod_grand_archives_ct",
        "title": "Elden Ring CT (The Grand Archives / TGA)",
        "author": "The Grand Archives",
        "category": "调试工具 (Debug / Cheat Tool)",
        "desc": "用于调试与资源查看的 Cheat Engine 表，可生成包含 DLC 在内的全部物品 (Item Gib)、点亮全部赐福传送点、开启自由视角飞行摄像机、复活 NPC，以及重置 Boss 挑战状态。",
        "dependencies": [
          "Cheat Engine 7.5+",
          "EAC Offline Bypass"
        ],
        "installPath": "自定义目录 (配合 Cheat Engine 使用)",
        "installSteps": [
          "下载并安装 Cheat Engine 7.5+",
          "先运行 launchmod_eldenring.bat 进入游戏并载入存档",
          "双击打开 EldenRing.CT 表，点击左上角电脑图标附着到 eldenring.exe 进程",
          "勾选 Open 表头，展开 Scripts -> Item Gib 即可按列表生成对应装备"
        ],
        "isDirect": false,
        "nexusUrl": "https://github.com/The-Grand-Archives/Elden-Ring-CT-TGA"
      },
      {
        "id": "mod_err_reforged",
        "title": "ERR - ELDEN RING Reforged",
        "author": "Kirnifr and the Reforged team",
        "category": "玩法机制调整 (Gameplay Overhaul)",
        "desc": "重新设计交界地的战斗机制：加入类似《只狼》的招架弹反系统、新的法术连段、复仇者难度模式，以及赐福点 Boss 连战挑战。",
        "dependencies": [
          "ModEngine2"
        ],
        "installPath": "<ModEngine2Root>/mod/",
        "installSteps": [
          "下载 ERR 安装包，将其解压覆盖至 ModEngine2/mod/ 目录下",
          "启动 launchmod_eldenring.bat 进入游戏"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/eldenring/mods/541",
        "version": "2.3.9.1",
        "downloads": "1.3M",
        "endorsements": "16.7K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1245620,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/elden-ring-shadow-of-the-erdtree-trainer-1768067282/",
      "version": "v1.02-v1.16.*+",
      "optionsCount": 35,
      "lastUpdated": "2026-01-02",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 3",
              "action": "无限专注值 (FP) (Infinite FP)"
            },
            {
              "key": "Num 4",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 8",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Num /",
              "action": "无限马匹生命 (Infinite Horse HP)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "冻结敌人位置 (Freeze Enemies Position)"
            },
            {
              "key": "Alt+Num 0",
              "action": "修改最大生命 (Edit Max HP)"
            },
            {
              "key": "Alt+Num .",
              "action": "修改最大专注值 (FP) (Edit Max FP)"
            },
            {
              "key": "Alt+Num +",
              "action": "修改最大耐力 (Edit Max Stamina)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Num 6",
              "action": "物品无限使用 (Infinite Item Usage)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改卢恩 (Edit Runes)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "卢恩倍率 (Runes Multiplier)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "死亡不掉卢恩 (Won’t Lose Runes When Player Dies)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 9",
              "action": "免疫所有负面状态 (Immune To All Negative Status)"
            },
            {
              "key": "Alt+Num 1",
              "action": "修改等级 (Edit Level)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "开启飞行模式 (Enable Fly Mode)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "向上飞 (Fly Up)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "向下飞 (Fly Down)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Alt+Num 2",
              "action": "修改生命力 (Edit Vigor)"
            },
            {
              "key": "Alt+Num 3",
              "action": "修改集中力 (Edit Mind)"
            },
            {
              "key": "Alt+Num 4",
              "action": "修改耐力 (Edit Endurance)"
            },
            {
              "key": "Alt+Num 5",
              "action": "修改力量 (Edit Strength)"
            },
            {
              "key": "Alt+Num 6",
              "action": "修改敏捷 (Edit Dexterity)"
            },
            {
              "key": "Alt+Num 7",
              "action": "修改智力 (Edit Intelligence)"
            },
            {
              "key": "Alt+Num 8",
              "action": "修改信仰 (Edit Faith)"
            },
            {
              "key": "Alt+Num 9",
              "action": "修改感应 (Edit Arcane)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.14（未实测）",
    "radarSecretCode": "法环",
    "pitfallNote": {
      "title": "老L避坑笔记 (艾尔登法环 黄金树幽影 v1.14)",
      "tips": [
        "【EAC 与封号】：FromSoftware 的 Easy Anti-Cheat 检测到内存修改会对账号做处罚，具体处罚时长官方没有公开说明，网上流传的天数也无法确认。切勿在官方联机在线状态下注入，改游戏只在离线下进行（用 ModEngine2 或替换启动的方式不加载 EAC，只能离线玩）。",
        "【幽影树庇护机制】：幽影之地的难度主要看幽影树庇护（Scadutree Blessing），它和角色等级分开计算。在赐福点使用收集到的幽影树碎片可以提升庇护，提高造成的伤害、降低受到的伤害；它只在幽影之地生效。卡关时优先找碎片。",
        "【无缝联机独立存档】：Seamless Co-op 用独立的 .co2 存档，不连官方匹配服务器。它是第三方 Mod，会不会被封号没有人能担保；别把 .co2 存档改回原版存档带上线。"
      ]
    },
    "scenarioBundles": [],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】艾尔登法环 离线启动说明\necho ========================================================\necho   【老L·单机避坑局】艾尔登法环 离线启动说明\necho   本脚本只检查游戏主程序在不在，不改任何文件\necho ========================================================\necho.\nif not exist \"Game\\eldenring.exe\" (\n    echo [!] 当前目录下没有 Game\\eldenring.exe，脚本什么都没改。\n    echo     请把本脚本放到 ELDEN RING 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\necho [+] 找到 Game\\eldenring.exe\necho [i] 用 Mod：解压 ModEngine2，Mod 放进它的 mod 目录，双击它自带的 launchmod_eldenring.bat 启动。\necho     这样启动不加载 EAC，只能离线玩；别带着改过的游戏或存档上线，有封号风险。\necho [i] 本脚本没有检查 ModEngine2 和 EAC，也不会替你启动游戏。\necho [i] 脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho.\npause\n",
    "compatibilityStatus": "yellow",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "latestSteamPatch": "Alexander, Warrior Jar Artisan Keycap has arrived!",
    "steamBuildId": "25827938",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "风灵月影修改器最后更新于 2026-01-02，早于 Steam 当前版本（2026-10-20，build 25827938），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "带 EAC 反作弊，联机模式别用 Mod/修改器；更新后等 Mod Engine 2 和所用 Mod 适配再用。",
    "lastUpdated": "2026-10-22",
    "heatTier": "solar",
    "radarReason": "trainer-behind",
    "steamBuildUpdatedAt": "2026-10-20T07:00:45Z",
    "radarFramework": {
      "name": "Mod Engine 2",
      "url": "https://github.com/soulsmods/ModEngine2"
    },
    "radarAdvice": {
      "zh-CN": "带 EAC 反作弊，联机模式别用 Mod/修改器；更新后等 Mod Engine 2 和所用 Mod 适配再用。",
      "en": "Has Easy Anti-Cheat: never use mods or trainers online. After updates, wait for Mod Engine 2 and your mods."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302237841"
  },
  {
    "id": "skyrim-se",
    "rank": 6,
    "title": "The Elder Scrolls V: Skyrim Special Edition",
    "titles": {
      "en": "The Elder Scrolls V: Skyrim SE",
      "zh-CN": "上古卷轴 5：天际重制版",
      "zh-TW": "上古卷軸 5：無界天際 特別版",
      "ja": "The Elder Scrolls V: Skyrim SE",
      "ko": "엘더스크롤 5: 스카이림 SE",
      "ru": "The Elder Scrolls V: Skyrim SE",
      "de": "The Elder Scrolls V: Skyrim SE",
      "es": "The Elder Scrolls V: Skyrim SE"
    },
    "aliases": [
      "老滚5",
      "老滚",
      "天际",
      "天际重制版",
      "上古卷轴",
      "上古卷轴5",
      "skyrim"
    ],
    "developer": "Bethesda Game Studios",
    "releaseYear": 2016,
    "genre": "Open World RPG",
    "steamRating": "94% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "Bethesda Creation 引擎原生自带控制台：\n1. 快捷键：游戏中随时按下键盘左上角【~】键 (波浪键 / ESC下方) 暂停并呼出全屏控制台；\n2. 输入法避坑：若无反应，请在 Windows 任务栏切换为'英语(美国)'美式键盘输入法，或在 Documents/My Games/Skyrim Special Edition/Skyrim.ini 的 [General] 下确认 bAllowConsole=1；\n3. 防闪退：想减少意外闪退，可以装 SSE Engine Fixes，它修了一批引擎层面的问题，但不能保证完全不闪退。\n4. 简写技巧：FormID 开头的 0 可以全部省略，比如金币的 FormID 是 0000000F，player.additem 0000000F 10000 可以写成 player.additem f 10000。",
      "en": "The Bethesda Creation Engine has a full native console:\n1. Hotkey: press ~ (Tilde, below Esc) in-game any time to pause and open the full-screen console.\n2. If it doesn't respond: switch Windows to a US English keyboard layout, or check bAllowConsole=1 under [General] in Documents/My Games/Skyrim Special Edition/Skyrim.ini.\n3. Crash reduction: installing SSE Engine Fixes patches a number of engine-level bugs and can reduce (not guarantee against) crashes.\n4. Shorthand: all leading zeros in a FormID can be dropped — Gold's FormID is 0000000F, so 'player.additem 0000000F 10000' can be written as 'player.additem f 10000'."
    },
    "popularCommands": [
      "tgm",
      "player.additem 0000000F 100000",
      "player.setav carryweight 99999",
      "tcl",
      "tmm 1",
      "coc qasmoke",
      "unlock"
    ],
    "hasMods": true,
    "modInstallPath": "<SteamLibrary>/steamapps/common/Skyrim Special Edition/Data/",
    "mustHaveMods": [
      {
        "name": "Skyrim Script Extender (SKSE64)",
        "category": "Core Framework",
        "desc": "绝大部分现代脚本MOD前置",
        "url": "https://www.nexusmods.com/skyrimspecialedition/mods/30379"
      },
      {
        "name": "SkyUI",
        "category": "UI Overhaul",
        "desc": "优化原版界面，改善 PC 端的鼠标键盘操作体验。",
        "url": "https://www.nexusmods.com/skyrimspecialedition/mods/12604"
      },
      {
        "name": "Unofficial Skyrim Special Edition Patch - USSEP",
        "category": "Bug Fixes",
        "desc": "非官方的综合性原版 BUG 修复补丁。",
        "url": "https://www.nexusmods.com/skyrimspecialedition/mods/266"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite MP (无限魔法值 (MP))"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Edit Gold (修改金币)"
      },
      {
        "key": "Num 5",
        "action": "Edit Perk Points (修改天赋点)"
      },
      {
        "key": "Num 6",
        "action": "Zero Weight (零重量)"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Num 8",
        "action": "Set Jump Height (设置跳跃高度)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "13.9B",
      "totalMods": "144,833",
      "checkedAt": "2026-11-20",
      "nexusDomain": "skyrimspecialedition"
    },
    "consoleCategories": [
      {
        "category": "👑 角色状态与上帝模式 (God Mode & Invulnerability)",
        "commands": [
          {
            "id": "skyrim_tgm",
            "name": {
              "zh-CN": "开关上帝模式 (tgm)",
              "en": "Toggle God Mode (tgm)"
            },
            "syntax_type": "creation_hex",
            "code": "tgm",
            "desc": "开启后角色免疫伤害，耐力与魔法不再消耗，负重不受限制；再次输入可关闭。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_tim",
            "name": {
              "zh-CN": "不死模式",
              "en": "Immortal Mode (tim)"
            },
            "syntax_type": "creation_hex",
            "code": "tim",
            "desc": "生命值/魔法/耐力正常扣减；生命值可被降到0，但不会因此死亡，其他伤害判定照常",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_tcl",
            "name": {
              "zh-CN": "开关穿墙穿模模式 (Toggle Collision)",
              "en": "Toggle Collision (tcl)"
            },
            "syntax_type": "creation_hex",
            "code": "tcl",
            "desc": "关闭物理碰撞检测，角色可以在空中自由移动并穿过墙体，可用于脱离被卡住的地形。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_carryweight",
            "name": {
              "zh-CN": "将背包负重上限设为 99,999",
              "en": "Set Carry Weight Upper Limit"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav carryweight 99999",
            "desc": "将角色负重上限直接设置为 99,999 磅，基本不会再因超重而减速。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim_Mod:Actor_Value_Indices"
          },
          {
            "id": "skyrim_speedmult",
            "name": {
              "zh-CN": "修改角色奔跑移速为 1.5 倍 (默认 100)",
              "en": "Set Movement Speed Multiplier"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav speedmult 150",
            "desc": "将移动速度基础值设为 150%（默认 100），收起或拔出武器一次后生效，可加快跑图速度。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim_Mod:Actor_Value_Indices"
          }
        ]
      },
      {
        "category": "💰 货币、开锁与技能熟练度提升 (Gold, Lockpicks & Skill Training)",
        "commands": [
          {
            "id": "skyrim_add_gold_100k",
            "name": {
              "zh-CN": "增加 100,000 金币 (FormID: 0000000F / f)",
              "en": "Add 100,000 Gold"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000F 100000",
            "desc": "向背包增加 10 万金币。可简写为 player.additem f 100000。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Gold"
          },
          {
            "id": "skyrim_add_lockpicks",
            "name": {
              "zh-CN": "增加 1,000 个开锁器 (FormID: 0000000A / a)",
              "en": "Add 1,000 Lockpicks"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000A 1000",
            "desc": "向背包增加 1,000 个开锁器。可简写为 player.additem a 1000。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Lockpick"
          },
          {
            "id": "skyrim_add_dragon_souls",
            "name": {
              "zh-CN": "获取 100 个龙魂",
              "en": "Add 100 Dragon Souls"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav dragonsouls 100",
            "desc": "向角色增加 100 个龙魂，可用于解锁已习得词语的龙吼技能。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim_Mod:Actor_Value_Indices"
          },
          {
            "id": "skyrim_advskill_smithing",
            "name": {
              "zh-CN": "锻造技能等级提升至 100",
              "en": "Advance Smithing Skill to 100"
            },
            "syntax_type": "creation_hex",
            "code": "player.advskill smithing 999999",
            "desc": "为锻造技能注入大量经验，使其升至满级 100（对应 Perk 仍需自行点出）。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_advskill_enchanting",
            "name": {
              "zh-CN": "附魔技能等级提升至 100",
              "en": "Advance Enchanting Skill to 100"
            },
            "syntax_type": "creation_hex",
            "code": "player.advskill enchanting 999999",
            "desc": "为附魔技能注入大量经验，使其升至满级 100（对应 Perk 仍需自行点出）。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_advskill_alchemy",
            "name": {
              "zh-CN": "炼金技能等级提升至 100",
              "en": "Advance Alchemy Skill to 100"
            },
            "syntax_type": "creation_hex",
            "code": "player.advskill alchemy 999999",
            "desc": "为炼金技能注入大量经验，使其升至满级 100。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          }
        ]
      },
      {
        "category": "🐉 龙吼学习与冷却时间调整 (Dragon Shouts & Cooldown)",
        "commands": [
          {
            "id": "skyrim_shout_unrelenting_force",
            "name": {
              "zh-CN": "习得不卸之力龙吼第一段 (Fus)",
              "en": "Teach Unrelenting Force, word 1 (Fus)"
            },
            "syntax_type": "creation_hex",
            "code": "player.teachword 13e22",
            "desc": "习得龙吼【不卸之力】第一段（Fus），可击退敌人；第二段词条ID为13e23，第三段为13e24。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Unrelenting_Force"
          },
          {
            "id": "skyrim_shout_whirlwind_sprint",
            "name": {
              "zh-CN": "旋风冲刺（第一段）",
              "en": "Whirlwind Sprint (word 1)"
            },
            "syntax_type": "creation_hex",
            "code": "player.teachword 2f7bb",
            "desc": "习得旋风冲刺龙吼第一段（Wuld）；第二段 Wuld Nah 的词条ID为 02f7bc，第三段 Wuld Nah Kest 为 02f7bd",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Whirlwind_Sprint"
          },
          {
            "id": "skyrim_shout_dragonrend",
            "name": {
              "zh-CN": "降龙之吼（第一段）",
              "en": "Dragonrend (word 1)"
            },
            "syntax_type": "creation_hex",
            "code": "player.teachword 44251",
            "desc": "习得降龙之吼第一段（Joor）",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Dragonrend"
          },
          {
            "id": "skyrim_zero_shout_recovery",
            "name": {
              "zh-CN": "龙吼冷却时间归零 (可连续释放龙吼)",
              "en": "Set Shout Recovery Cooldown to Zero"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav shoutrecoverymult 0",
            "desc": "将龙吼冷却恢复倍率设为 0，使龙吼可以连续释放，无需等待冷却。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim_Mod:Actor_Value_Indices"
          }
        ]
      },
      {
        "category": "⚡ 魔神器与传奇武器 (Daedric Artifacts & Legendary Weapons)",
        "commands": [
          {
            "id": "skyrim_spawn_dawnbreaker",
            "name": {
              "zh-CN": "派发魔神器：破晓者 (美瑞蒂亚单手剑/亡灵克星金光爆炸)",
              "en": "Spawn Dawnbreaker (0002ac61)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0004e4ee 1",
            "desc": "美瑞蒂亚的魔神器单手剑，攻击附加 10 点火焰伤害；击杀亡灵时有几率引发火焰爆炸，使周围亡灵着火并可能被烧毁。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Dawnbreaker"
          },
          {
            "id": "skyrim_spawn_mace_of_molag_bal",
            "name": {
              "zh-CN": "派发魔神器：莫拉格·巴尔钉头锤 (灵魂陷阱与体力吸取)",
              "en": "Spawn Mace of Molag Bal (000233e3)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000233e3 1",
            "desc": "莫拉格·巴尔的魔神器钉头锤，每次命中造成 25 点耐力和 25 点魔法伤害，并施加 3 秒灵魂陷阱效果。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Mace_of_Molag_Bal"
          },
          {
            "id": "skyrim_spawn_mehrunes_razor",
            "name": {
              "zh-CN": "派发魔神器：梅鲁涅斯的剃刀 (小概率直接击杀目标)",
              "en": "Spawn Mehrunes' Razor (000240d2)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000240d2 1",
            "desc": "破坏魔神的匕首，每次命中有 1.98% 的几率直接击杀目标。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Mehrunes_Razor"
          },
          {
            "id": "skyrim_spawn_azuras_star",
            "name": {
              "zh-CN": "派发魔神器：阿祖拉之星 (可重复使用的灵魂石)",
              "en": "Spawn Azura's Star (00063b27)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00063b27 1",
            "desc": "可重复使用的大型灵魂石，为武器或装备充能时只消耗其中储存的灵魂，星体本身不会被消耗。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Azura%27s_Star"
          },
          {
            "id": "skyrim_spawn_spellbreaker",
            "name": {
              "zh-CN": "派发魔神器：破法者 (举盾生成 50 点魔法结界)",
              "en": "Spawn Spellbreaker (0004585a)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00045f96 1",
            "desc": "瘟疫魔神的重盾，格挡时生成可抵御最多 50 点法术伤害的护盾。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Spellbreaker"
          },
          {
            "id": "skyrim_spawn_wabbajack",
            "name": {
              "zh-CN": "派发魔神器：瓦巴杰克 (疯神法杖搞怪随机形变)",
              "en": "Spawn Wabbajack (000139b9)"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0002ac6f 1",
            "desc": "谢尔格拉的魔神法杖，攻击会触发随机效果：可能造成元素伤害、治疗目标、使目标隐形，或把目标变成鸡、兔子、泥沼蟹等动物，偶尔会直接杀死目标。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Wabbajack"
          }
        ]
      },
      {
        "category": "🛠️ 锻造装备与材料 (Daedric/Dragon Armor & Materials)",
        "commands": [
          {
            "id": "skyrim_spawn_daedric_sword",
            "name": {
              "zh-CN": "派发魔族巨剑 (Daedric Greatsword: 0001396b)",
              "en": "Spawn Daedric Greatsword"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000139b9 1",
            "desc": "派发魔族巨剑，基础伤害在天际双手武器中较高。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Daedric_Smithing"
          },
          {
            "id": "skyrim_spawn_daedric_armor",
            "name": {
              "zh-CN": "派发魔族重甲胸甲 (Daedric Armor: 00013969)",
              "en": "Spawn Daedric Armor Heavy"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0001396b 1",
            "desc": "派发魔族重甲的胸甲部件，护甲值在天际重甲中处于较高水平。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Daedric_Smithing"
          },
          {
            "id": "skyrim_spawn_daedric_hearts",
            "name": {
              "zh-CN": "派发 100 颗魔族之心 (稀缺锻造素材: 0003ad5b)",
              "en": "Spawn 100 Daedric Hearts"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0003ad5b 100",
            "desc": "一次性获得 100 颗魔族之心，是锻造魔族护甲与武器所需的材料。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Daedra_Heart"
          },
          {
            "id": "skyrim_spawn_dragon_scales",
            "name": {
              "zh-CN": "派发 100 个龙鳞 (龙骨防具核心素材: 0003ad57)",
              "en": "Spawn 100 Dragon Scales"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0003ada3 100",
            "desc": "一次性获得 100 个龙鳞，是锻造龙鳞轻甲等龙骨装备所需的材料。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Dragon_Scales"
          },
          {
            "id": "skyrim_spawn_ebony_ingots",
            "name": {
              "zh-CN": "派发 100 个乌木锭 (重装强化金属: 0003ad5e)",
              "en": "Spawn 100 Ebony Ingots"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0005ad9d 100",
            "desc": "一次性获得 100 个乌木锭，可用于在工作台强化装备（含强化至「传奇」等级）。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Ebony_Ingot"
          }
        ]
      },
      {
        "category": "🚨 任务卡关修复与进度推进 (Quest Bug Fixes & SetStage)",
        "commands": [
          {
            "id": "skyrim_fix_greybeards_mq105",
            "name": {
              "zh-CN": "修复高吼峰灰胡子召唤卡关 (setstage MQ105 10)",
              "en": "Fix Greybeards Call Quest (MQ105)"
            },
            "syntax_type": "creation_hex",
            "code": "setstage MQ105 10",
            "desc": "若击败第一条飞龙后灰胡子的召唤吼声未能触发，可用此指令强制推进任务阶段。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:The_Way_of_the_Voice"
          },
          {
            "id": "skyrim_fix_alduins_wall_mq203",
            "name": {
              "zh-CN": "修复【奥杜因之墙】NPC卡关 (setstage MQ203 280)",
              "en": "Fix Alduin's Wall Quest Bug (MQ203)"
            },
            "syntax_type": "creation_hex",
            "code": "setstage MQ203 280",
            "desc": "若伊思本或戴尔芬卡在该步骤不触发后续对话，可用此指令强制将任务推进到下一阶段。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Alduin%27s_Wall"
          },
          {
            "id": "skyrim_fix_vaermina_da16",
            "name": {
              "zh-CN": "修复【苏醒之梦】卡关 (setstage DA16 200)",
              "en": "Fix Waking Nightmare Quest Bug (DA16)"
            },
            "syntax_type": "creation_hex",
            "code": "setstage DA16 200",
            "desc": "若喝下药水后无法进入梦境回忆而卡关，可用此指令将任务跳到净化完成阶段。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Waking_Nightmare"
          },
          {
            "id": "skyrim_sqt_query",
            "name": {
              "zh-CN": "查询当前所有活动任务的目标代码 (Show Quest Targets)",
              "en": "Show Active Quest Targets (sqt)"
            },
            "syntax_type": "creation_hex",
            "code": "sqt",
            "desc": "在控制台输出当前激活任务的 Quest ID 与目标内部代号，用于排查任务卡关。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_companion_moveto",
            "name": {
              "zh-CN": "强制将卡在地形或失踪的随从传送至身旁",
              "en": "Teleport Missing Follower to Player"
            },
            "syntax_type": "creation_hex",
            "code": "prid 000a2c94\nmoveto player",
            "desc": "可将卡在地形中或走丢的随从（例如莱迪亚 Lydia，ID 000A2C94）传送到玩家面前。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          }
        ]
      },
      {
        "category": "🏡 炉火 DLC 建材补给与清除悬赏 (Hearthfire & Crime Clearing)",
        "commands": [
          {
            "id": "skyrim_hearthfire_quarried_stone",
            "name": {
              "zh-CN": "派发 500 个采掘石料 (炉火豪宅地基核心: 0300306c)",
              "en": "Spawn 500 Quarried Stones"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0300306c 500",
            "desc": "炉火 DLC 建造房屋所需的建材之一，省去在采石坑手动挖掘的步骤。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Quarried_Stone"
          },
          {
            "id": "skyrim_hearthfire_clay",
            "name": {
              "zh-CN": "派发 500 块粘土 (墙壁与烤箱素材: 03003043)",
              "en": "Spawn 500 Clays"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 03003043 500",
            "desc": "一次性获得 500 块粘土，是建造炉火房屋部分房间所需的材料之一。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Clay"
          },
          {
            "id": "skyrim_hearthfire_iron_ingots",
            "name": {
              "zh-CN": "派发 300 块铁锭 (用于打造成千枚铁钉与合页)",
              "en": "Spawn 300 Iron Ingots for Nails"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0005ace4 300",
            "desc": "一次性获得 300 块铁锭，可在铁砧上加工成铁钉等建材。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Iron_Ingot"
          },
          {
            "id": "skyrim_clear_bounty",
            "name": {
              "zh-CN": "清空当前要塞所有通缉悬赏罪名",
              "en": "Clear All Crime Bounty"
            },
            "syntax_type": "creation_hex",
            "code": "player.setcrimegold 0",
            "desc": "将当前悬赏金清零，卫兵会停止敌对状态，无需入狱或缴纳罚款。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          }
        ]
      },
      {
        "category": "🌌 开发者房间、全地图标与全法术解锁 (Dev Room, Map & All Spells)",
        "commands": [
          {
            "id": "skyrim_coc_qasmoke",
            "name": {
              "zh-CN": "传送至开发者测试房间烟雾房 (coc qasmoke: 包含全天际所有物品箱)",
              "en": "Teleport to Dev Smoke Room (coc qasmoke)"
            },
            "syntax_type": "creation_hex",
            "code": "coc qasmoke",
            "desc": "Bethesda 官方的测试房间，摆放着按分类整理的全部物品宝箱，可直接拿取。输入 coc riverwood 可传送回溪木镇。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_tmm_1",
            "name": {
              "zh-CN": "点亮大地图所有地标 (Toggle Map Markers: 包含未探明区域)",
              "en": "Unlock All Map Markers (tmm 1)"
            },
            "syntax_type": "creation_hex",
            "code": "tmm 1",
            "desc": "点亮地图上约 400 个地下城、山峰、营地与城市地标，并可直接快速旅行至这些地点。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_psb_all_spells",
            "name": {
              "zh-CN": "解锁全天际所有魔法与法术 (Player Spell Book)",
              "en": "Unlock All Spells (psb)"
            },
            "syntax_type": "creation_hex",
            "code": "psb",
            "desc": "将游戏中所有法术（包括未在游戏中实际使用的测试法术）加入角色的法术书。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_tfc_freecam",
            "name": {
              "zh-CN": "开启自由飞行摄影摄像机并暂停时间 (tfc 1)",
              "en": "Toggle Free Camera (tfc 1)"
            },
            "syntax_type": "creation_hex",
            "code": "tfc 1",
            "desc": "开启自由摄像机并暂停游戏画面，可脱离角色视角在场景中自由移动和缩放，便于截图。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          },
          {
            "id": "skyrim_tm_hide_hud",
            "name": {
              "zh-CN": "隐藏/恢复全部界面 HUD 与准星 (无UI纯净截图)",
              "en": "Toggle Menus / Hide HUD (tm)"
            },
            "syntax_type": "creation_hex",
            "code": "tm",
            "desc": "隐藏或恢复血条、罗盘、准星等界面元素（隐藏后仍可打开控制台重新输入 tm 恢复）。",
            "framework_required": "None (Native Console)",
            "source": "https://en.uesp.net/wiki/Skyrim:Console"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "mod_skse64",
        "title": "Skyrim Script Extender (SKSE64)",
        "author": "Ian Patterson and Stephen Abel (ianpatt, behippo)",
        "category": "框架 / 前置",
        "desc": "扩展 Papyrus 脚本引擎功能的工具，是许多高级 UI 与功能类 Mod 的前置。",
        "dependencies": [
          "None (独立启动器)"
        ],
        "installPath": "<GameRoot>/",
        "installSteps": [
          "下载与当前游戏版本匹配的 SKSE64 压缩包",
          "将压缩包内的 skse64_loader.exe 与 .dll 文件复制到游戏根目录（与 SkyrimSE.exe 同级）",
          "将 Data/ 文件夹合并进游戏的 Data/ 目录",
          "之后启动游戏请运行 skse64_loader.exe"
        ],
        "isDirect": true,
        "nexusUrl": "https://github.com/ianpatt/skse64",
        "version": "v2.2.6",
        "downloads": "14.8M",
        "endorsements": "128.5K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/ianpatt/skse64/releases/download/v2.2.6/skse64_2_02_06.7z",
        "downloadFilename": "skse64_2_02_06.7z"
      },
      {
        "id": "mod_sse_engine_fixes",
        "title": "SSE Engine Fixes (skse64 plugin)",
        "author": "aers - Nukem - Ryan",
        "category": "引擎修复",
        "desc": "SKSE64 插件，用于修复引擎相关问题，包括高帧率下的物理异常、口型不同步、部分内存泄漏与崩溃问题；可选配置在使用 Mod 时仍启用 Steam 成就。",
        "dependencies": [
          "SKSE64",
          "Address Library for SKSE Plugins"
        ],
        "installPath": "<GameRoot>/Data/SKSE/Plugins/",
        "installSteps": [
          "安装 Part 1 到 MO2 或 Vortex 模组管理器中并启用",
          "将 Part 2 解压后的 d3dx9_42.dll 与 tbb.dll 手动放入游戏根目录 (与 SkyrimSE.exe 同级)",
          "配置 EngineFixes.toml 开启 EnableAchievementsWithMods = true"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/skyrimspecialedition/mods/17230",
        "version": "7.0.20",
        "downloads": "30.4M",
        "endorsements": "189.4K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mod_skyui",
        "title": "SkyUI",
        "author": "SkyUI Team",
        "category": "界面",
        "desc": "为 PC 玩家优化界面的 Mod，提供物品列表排序/搜索、分类收藏夹，以及 MCM（Mod 配置菜单）等功能。",
        "dependencies": [
          "SKSE64"
        ],
        "installPath": "<GameRoot>/Data/",
        "installSteps": [
          "需先安装 SKSE64",
          "通过 MO2 或 Vortex 安装 SkyUI 压缩包并启用",
          "用 skse64_loader.exe 启动游戏后，按 ESC 可看到 Mod Configuration 菜单"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/skyrimspecialedition/mods/12604",
        "version": "6.9",
        "downloads": "26.6M",
        "endorsements": "509.2K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mod_ussep",
        "title": "Unofficial Skyrim Special Edition Patch - USSEP",
        "author": "The Unofficial Patch Project Team",
        "category": "漏洞修复",
        "desc": "综合性的漏洞修复补丁，目标是修复官方未解决的大量任务、网格、材质与文本等问题。",
        "dependencies": [
          "Skyrim Special Edition 官方三大DLC"
        ],
        "installPath": "<GameRoot>/Data/",
        "installSteps": [
          "通过模组管理器安装 USSEP",
          "在插件加载顺序中将该补丁放在官方 DLC 之后、其余 Mod 之前"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/skyrimspecialedition/mods/266",
        "version": "4.3.9c",
        "downloads": "28.6M",
        "endorsements": "482.1K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 489830,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/the-elder-scrolls-v-skyrim-special-edition-trainer/",
      "version": "v1.0-v20231205+",
      "optionsCount": 10,
      "lastUpdated": "2023-12-05",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限魔法值 (MP) (Infinite MP)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 9",
              "action": "无坠落伤害 (No Fall Damage)"
            },
            {
              "key": "Num 0",
              "action": "龙吼无冷却 (Dragon Shouts No Cooldown)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "修改金币 (Edit Gold)"
            },
            {
              "key": "Num 6",
              "action": "零重量 (Zero Weight)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 5",
              "action": "修改天赋点 (Edit Perk Points)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Num 8",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.6.1170（未实测）",
    "radarSecretCode": "老滚5",
    "pitfallNote": {
      "title": "老L避坑笔记 (上古卷轴5 天际重制版 v1.6.1170)",
      "tips": [
        "【FormID省略前导零】：控制台输入代码时，前导的 0 可以全部省略。比如金币的 FormID 是 0000000F，直接输入 player.additem f 100000 也能生效。",
        "【别随手跑 caqs】：任务卡关不要图省事运行 caqs（强制推进全游戏的任务进度）——UESP 上写的是“不建议日常使用，可能导致游戏崩溃”，卡关应该用 setstage <QuestID> <Stage> 针对性处理具体那个任务。"
      ]
    },
    "scenarioBundles": [
      {
        "id": "skyrim_starter_bundle",
        "type": "starter",
        "name": "抓根宝开荒起飞包",
        "tag": "👑 萌新首选 · 零门槛",
        "badge": "天际首富",
        "desc": "开启上帝模式 + 立即获得 10 万金币 + 负重上限提升至 50,000 + 可用于脱离卡住的地形，方便新手开局。",
        "highlights": [
          "tgm 上帝模式（角色免疫伤害，耐力与魔法不消耗，负重不受限制）",
          "player.additem f 100000（获得 10 万金币）",
          "player.modav carryweight 50000（提升负重上限）",
          "tcl 穿墙开关（可用于脱离卡住的地形）"
        ],
        "code": "; [老L·极客场景套餐] 上古卷轴5 抓根宝开荒起飞包\ntgm\nplayer.additem f 100000\nplayer.modav carryweight 50000\nplayer.setav speedmult 130"
      },
      {
        "id": "skyrim_salvation_bundle",
        "type": "salvation",
        "name": "恶性卡关与NPC复活救赎包",
        "tag": "🛠️ 坏档急救",
        "badge": "急救工具",
        "desc": "用于解决任务 NPC 卡死不动、复活重要随从、快速进入官方测试房间等情况。",
        "highlights": [
          "resurrect 1（点击NPC尸体使其复活并回满生命值）",
          "coc qasmoke（传送到官方测试房间；输入 coc riverwood 返回溪木镇）",
          "setstage 用于强制推进卡住的任务",
          "tai / tcai 用于解除 NPC 的 AI 死锁状态"
        ],
        "code": "; [老L·极客场景套餐] 上古卷轴5 恶性卡关与NPC复活救赎包\n; 救活NPC：按 ~ 鼠标左键点击尸体后输入 resurrect 1\n; 进入开发者烟雾房：\ncoc qasmoke\n; 修复卡关任务（以唤醒巨龙为例，定向推进到击杀米尔墨尼尔）：\nsetstage MQ104 90"
      }
    ],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】上古卷轴5 天际重制版 控制台说明\necho ========================================================\necho   【老L·单机避坑局】天际重制版 控制台说明\necho   本脚本只检查游戏主程序在不在，不改任何文件\necho ========================================================\necho.\nif not exist \"SkyrimSE.exe\" (\n    echo [!] 当前目录下没有 SkyrimSE.exe，脚本什么都没改。\n    echo     请把本脚本放到 Skyrim Special Edition 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\necho [+] 找到 SkyrimSE.exe\necho [i] 进游戏按 ~ (波浪键) 呼出控制台；没反应就先切到英文输入法。\necho [i] FormID 开头的 0 可以省略，比如 player.additem 0000000F 100 可以写成 player.additem f 100。\necho [i] 脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Celebrate 15 Years of Skyrim with the Anniversary Creation Bundle",
    "steamBuildId": "24914197",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-08-27（build 24914197），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先别急着进，等 SKSE64 和 SKSE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
    "lastUpdated": "2026-10-18",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-08-27T14:00:09Z",
    "radarFramework": {
      "name": "SKSE64",
      "url": "https://skse.silverlock.org/"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先别急着进，等 SKSE64 和 SKSE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
      "en": "After a game update, wait for matching SKSE64 and SKSE plugin builds before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849192144180604"
  },
  {
    "id": "fallout-4",
    "rank": 7,
    "title": "Fallout 4",
    "titles": {
      "en": "Fallout 4",
      "zh-CN": "辐射 4",
      "zh-TW": "異塵餘生 4",
      "ja": "フォールアウト4",
      "ko": "폴아웃 4",
      "ru": "Fallout 4",
      "de": "Fallout 4",
      "es": "Fallout 4"
    },
    "aliases": [
      "辐射4",
      "辐射",
      "fallout4",
      "fallout"
    ],
    "developer": "Bethesda Game Studios",
    "releaseYear": 2015,
    "genre": "Post-Apocalyptic Open World RPG",
    "steamRating": "83% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "【次世代更新避坑与控制台开启】\n1. 控制台呼出：游戏中按下【~】(波浪键) 暂停并呼出控制台；\n2. 次世代更新 (v1.10.980 起) 避坑必看：\n   - 路径一 (次世代原生模式)：若玩次世代新版，需要装支持次世代更新的 F4SE 版本和对应的 Address Library（旧版本插件要等作者更新后才能用），并在 Steam 游戏属性中设置【仅在我启动该游戏时更新】减少后台自动更新（不能保证不被更新）；\n   - 路径二 (经典降级模式)：若想用老 Mod，可以用 Fallout 4 Downgrader 把主程序回退到次世代更新前的 1.10.163 版本；\n3. 批处理 (bat 命令)：在游戏根目录新建文本文件 (如 all_materials.txt，每行一条指令)，游戏中在控制台输入 bat all_materials 就能按文件内容依次执行里面的指令。",
      "en": "Next-Gen Update Pitfalls & Console:\n1. Press ~ (Tilde) in-game to pause and open the console.\n2. Next-Gen update (v1.10.980+): if you're on the new build, you need an F4SE version that supports the Next-Gen update plus the matching Address Library (old plugins won't load until their authors update them); in Steam properties set updates to 'Only update this game when I launch it' to cut down background auto-updates (not guaranteed to stop them).\n   If you want to keep using older mods instead, Fallout 4 Downgrader can roll the main executable back to the pre-Next-Gen 1.10.163 build.\n3. Batch files: create a text file in the game's root folder (e.g. all_materials.txt, one command per line); typing 'bat all_materials' in the console runs every command in that file in order."
    },
    "popularCommands": [
      "tgm",
      "player.additem 0000000F 100000",
      "player.setav carryweight 99999",
      "setav 349 9999999",
      "attachmod 001cc2ac",
      "attachmod 001e7c20",
      "tcl",
      "coc RedRocketExt"
    ],
    "hasMods": true,
    "modInstallPath": "<SteamLibrary>/steamapps/common/Fallout 4/Data/",
    "mustHaveMods": [
      {
        "name": "Fallout 4 Script Extender (F4SE)",
        "category": "Core Framework",
        "desc": "辐射4模组核心引擎扩展",
        "url": "https://www.nexusmods.com/fallout4/mods/42147"
      },
      {
        "name": "Unofficial Fallout 4 Patch - UFO4P",
        "category": "Bug Fixes",
        "desc": "非官方的综合性 BUG 修复补丁，修复大量官方未解决的问题。",
        "url": "https://www.nexusmods.com/fallout4/mods/4598"
      },
      {
        "name": "Place Everywhere",
        "category": "Settlement Building",
        "desc": "聚落建房随处摆放，解除红字碰撞限制",
        "url": "https://www.nexusmods.com/fallout4/mods/9424"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite AP (无限行动点 (AP))"
      },
      {
        "key": "Num 4",
        "action": "Zero Radiation (零辐射)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 6",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 7",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 8",
        "action": "No Recoil (无后坐力)"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 角色状态与废土生存 (God Mode & Wasteland Survival)",
        "commands": [
          {
            "id": "fo4_tgm",
            "name": {
              "zh-CN": "开关上帝模式 (tgm)",
              "en": "Toggle God Mode (tgm)"
            },
            "syntax_type": "creation_hex",
            "code": "tgm",
            "desc": "开启后角色免疫伤害、辐射伤害与水下缺氧伤害，弹药、负重与行动点不受限制，且无需换弹；再次输入关闭。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_tim",
            "name": {
              "zh-CN": "开关不死锁血模式 (tim)",
              "en": "Toggle Immortal Mode (tim)"
            },
            "syntax_type": "creation_hex",
            "code": "tim",
            "desc": "角色仍会正常受到伤害显示效果，但生命值不会降到 0 而死亡；不会获得辐射免疫、无限行动点或弹药。注意：遇到处决类死亡动画时可能导致角色异常，请谨慎使用存档。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_tcl",
            "name": {
              "zh-CN": "开关穿墙飞行模式 (Toggle Collision: 悬浮飞行穿墙)",
              "en": "Toggle Collision (tcl)"
            },
            "syntax_type": "creation_hex",
            "code": "tcl",
            "desc": "关闭物理碰撞，角色可以穿过地形与建筑自由移动，可用于脱离卡住的地形。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_rads_zero",
            "name": {
              "zh-CN": "角色辐射污染清零 (消除红色上限减血条)",
              "en": "Clear Radiation Pollution"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav rads 0",
            "desc": "将角色当前的辐射值清零，恢复因辐射占用而减少的生命上限。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_carryweight",
            "name": {
              "zh-CN": "永久扩增随身背包负重上限至 99,999 (捡垃圾核心)",
              "en": "Set Carry Weight Limit"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav carryweight 99999",
            "desc": "将角色负重上限设置为 99,999，基本不会再因负重超限而减速。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          }
        ]
      },
      {
        "category": "💰 货币、发夹与聚变核心能源 (Caps, Bobby Pins & Fusion Cores)",
        "commands": [
          {
            "id": "fo4_add_caps_100k",
            "name": {
              "zh-CN": "增加 100,000 瓶盖货币 (FormID: 0000000F / f)",
              "en": "Add 100,000 Bottle Caps"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000F 100000",
            "desc": "向背包增加 10 万瓶盖。可简写为 player.additem f 100000。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_add_bobby_pins",
            "name": {
              "zh-CN": "增加 1,000 根发夹开锁器 (FormID: 0000000A / a)",
              "en": "Add 1,000 Bobby Pins"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000A 1000",
            "desc": "向背包增加 1,000 根发夹，用于撬锁。可简写为 player.additem a 1000。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Bobby_pin_(Fallout_4)"
          },
          {
            "id": "fo4_add_fusion_cores",
            "name": {
              "zh-CN": "派发 100 颗核聚变核心 (动力装甲电池: 00075fe4)",
              "en": "Add 100 Fusion Cores"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00075fe4 100",
            "desc": "向背包增加 100 颗满电的核聚变核心，用于给动力装甲供电。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_add_stimpaks",
            "name": {
              "zh-CN": "派发 200 支治疗针 (Stimpak: 00023736)",
              "en": "Add 200 Stimpaks"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00023736 200",
            "desc": "向背包增加 200 支治疗针。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Stimpak_(Fallout_4)"
          },
          {
            "id": "fo4_add_radaway",
            "name": {
              "zh-CN": "派发 100 支消辐宁 (RadAway: 00023742)",
              "en": "Add 100 RadAway"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00023742 100",
            "desc": "派发 100 支消辐宁药剂，净化废土辐射带来的体内污染。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/RadAway_(Fallout_4)"
          }
        ]
      },
      {
        "category": "🏗️ 聚落建造空间与建材补给 (Settlement Building & Materials)",
        "commands": [
          {
            "id": "fo4_settlement_size_bypass",
            "name": {
              "zh-CN": "解除聚落建造空间容量上限 (setav 349 9999999)",
              "en": "Bypass Settlement Building Size Budget"
            },
            "syntax_type": "creation_hex",
            "code": "setav 349 9999999",
            "desc": "在工房模式下对着工房控制台使用本指令，可将建造空间预算上限提高到极大值，使建造容量条基本不会用满。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_settlement_triangles_bypass",
            "name": {
              "zh-CN": "解除聚落绘制调用(Draw Call)预算上限",
              "en": "Remove settlement draw-call budget cap"
            },
            "syntax_type": "creation_hex",
            "code": "setav 34B 9999999",
            "desc": "AV 348 是聚落当前已使用的三角面计数，不是上限，设成极大值不会解除建造限制；三角面上限已由另一条命令(AV 349)覆盖，这里应改用 AV 34B 设置绘制调用预算上限，才能进一步解除建造数量限制",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_scrapall",
            "name": {
              "zh-CN": "拆解回收当前已加载区域的废墟",
              "en": "Scrap eligible junk in the currently loaded area"
            },
            "syntax_type": "creation_hex",
            "code": "scrapall",
            "desc": "进出工房模式后输入，拆解回收当前已加载区域(非整个地图)内可拆解的废墟；官方Wiki提示该命令可能误删范围外物品，需谨慎使用",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_add_steel_1000",
            "name": {
              "zh-CN": "派发 1,000 块钢铁 (基础建材: 000731a4)",
              "en": "Spawn 1,000 Steel"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000731a4 1000",
            "desc": "向背包增加 1,000 块钢铁，是建造所需的基础材料之一。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_add_wood_1000",
            "name": {
              "zh-CN": "派发 1,000 捆木材 (木结构基础: 000731a3)",
              "en": "Spawn 1,000 Wood"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000731a3 1000",
            "desc": "向背包增加 1,000 捆木材，是建造所需的基础材料之一。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_add_copper_500",
            "name": {
              "zh-CN": "派发 500 块纯铜 (发电机与电网电缆: 0006907c)",
              "en": "Spawn 500 Copper"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0006907c 500",
            "desc": "向背包增加 500 块铜，铜是搭建发电机、电线塔等通电设施所需的材料。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          }
        ]
      },
      {
        "category": "🔫 传奇武器词条自定义附魔 (Legendary Weapon Modding & Attachmod)",
        "commands": [
          {
            "id": "fo4_attachmod_two_shot",
            "name": {
              "zh-CN": "手持武器附魔【双弹】传奇词条 (多发射一发弹药)",
              "en": "Attach Legendary Mod: Two Shot"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001cc2ad",
            "desc": "为当前手持武器附加传奇词条【双弹】：每次射击额外多发射一发弹药，但后坐力增加 25%。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          },
          {
            "id": "fo4_attachmod_explosive",
            "name": {
              "zh-CN": "手持武器附魔【爆破】传奇词条 (子弹命中后产生范围爆炸)",
              "en": "Attach Legendary Mod: Explosive"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001e73bd",
            "desc": "为武器附加传奇词条【爆破】：子弹命中后造成 15 点范围爆炸伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          },
          {
            "id": "fo4_attachmod_furious",
            "name": {
              "zh-CN": "手持武器附魔【狂怒】传奇词条 (近战连续命中递增伤害)",
              "en": "Attach Legendary Mod: Furious"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001ef481",
            "desc": "近战武器专属词条：连续命中同一目标时，每次伤害提高 15%。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          },
          {
            "id": "fo4_attachmod_never_ending",
            "name": {
              "zh-CN": "手持武器附魔【无底洞】传奇词条 (弹匣容量等于携带弹药数)",
              "en": "Attach Legendary Mod: Never Ending"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001cc2ac",
            "desc": "将弹匣容量设置为与携带的备用弹药数量相同，可以减少换弹次数（镭射火枪、注射器枪、鱼叉枪与垃圾枪除外）。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          },
          {
            "id": "fo4_attachmod_kneecapper",
            "name": {
              "zh-CN": "手持武器附魔【膝盖收割者】传奇词条 (20%几率使双腿瘫痪)",
              "en": "Attach Legendary Mod: Kneecapper"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001f1048",
            "desc": "命中敌人有 20% 几率使其双腿瘫痪，大幅降低移动速度。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          },
          {
            "id": "fo4_attachmod_instigating",
            "name": {
              "zh-CN": "手持武器附魔【煽动】传奇词条 (对满血目标造成双倍伤害: 001f31b9)",
              "en": "Attach Legendary Mod: Instigating"
            },
            "syntax_type": "creation_hex",
            "code": "attachmod 001f04b8",
            "desc": "若目标生命值为满，本次攻击造成双倍伤害；适合用于遭遇战的第一击。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_legendary_weapon_effects"
          }
        ]
      },
      {
        "category": "🤖 全套 X-01 动力装甲与毁灭军备 (X-01 Power Armor & Heavy Ordnance)",
        "commands": [
          {
            "id": "fo4_spawn_x01_helm",
            "name": {
              "zh-CN": "派发 X-01 动力装甲头盔 (00154ac8)",
              "en": "Spawn X-01 Power Armor Helmet"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00154ac5 1",
            "desc": "派发 X-01 动力装甲头盔，可在装甲工作台升级，加装红外线侦测等模组。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/X-01_power_armor_(Fallout_4)"
          },
          {
            "id": "fo4_spawn_x01_torso",
            "name": {
              "zh-CN": "派发 X-01 动力装甲胸甲 (00154ac5)",
              "en": "Spawn X-01 Power Armor Torso"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00154ac8 1",
            "desc": "派发 X-01 动力装甲躯干部件，可改装喷气背包（Jetpack）实现飞行。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/X-01_power_armor_(Fallout_4)"
          },
          {
            "id": "fo4_spawn_x01_arms",
            "name": {
              "zh-CN": "派发 X-01 动力装甲左臂 (00154ac3) 与右臂 (00154ac4)",
              "en": "Spawn X-01 Power Armor Arms"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00154ac3 1",
            "desc": "派发 X-01 左右臂部件，可改装特斯拉线圈等近战强化模组。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/X-01_power_armor_(Fallout_4)"
          },
          {
            "id": "fo4_spawn_x01_legs",
            "name": {
              "zh-CN": "派发 X-01 动力装甲左腿 (00154ac6) 与右腿 (00154ac7)",
              "en": "Spawn X-01 Power Armor Legs"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00154ac6 1",
            "desc": "派发 X-01 左右腿部装甲，改装校准减震器可额外增加 100 点负重上限。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/X-01_power_armor_(Fallout_4)"
          },
          {
            "id": "fo4_spawn_fat_man",
            "name": {
              "zh-CN": "派发【胖子核弹发射器】(Fat Man: 001685c9) 与迷你核弹",
              "en": "Spawn Fat Man Launcher & Mini Nuke"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000bd56f 1",
            "desc": "派发胖子核弹发射器；可搭配 player.additem 000e6b2e 20 额外获得 20 枚迷你核弹。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fat_Man_(Fallout_4)"
          },
          {
            "id": "fo4_spawn_gauss_rifle",
            "name": {
              "zh-CN": "派发高斯步枪 (Gauss Rifle: 00004240) 与 2mm 电磁弹",
              "en": "Spawn Gauss Rifle & 2mm EC"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000d1eb0 1",
            "desc": "派发高斯步枪，蓄力后可发射高伤害的穿透弹药。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Gauss_rifle_(Fallout_4)"
          }
        ]
      },
      {
        "category": "👥 伙伴好感度、恶性卡关与阵营进度抢救 (Affinity & Quest Repair)",
        "commands": [
          {
            "id": "fo4_max_companion_affinity",
            "name": {
              "zh-CN": "伙伴好感度设为 1000",
              "en": "Max Companion Affinity (setav CA_affinity 1000)"
            },
            "syntax_type": "creation_hex",
            "code": "setav CA_affinity 1000",
            "desc": "点击目标同伴后输入本指令，可将好感度设为 1000（好感事件在 250/500/750/1000 触发；若该同伴可恋爱，上限为 1100），并解锁对应的专属 Perk。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_fix_cambridge_danse",
            "name": {
              "zh-CN": "修复剑桥警察局丹斯战斗后不说话卡关 (setstage BoS100 40)",
              "en": "Fix Cambridge Police Danse Dialog Bug"
            },
            "syntax_type": "creation_hex",
            "code": "setstage BoS100 40",
            "desc": "若剑桥警察局战斗结束后丹斯未触发后续对话而卡住，可用此指令强制推进任务阶段。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fire_Support"
          },
          {
            "id": "fo4_companion_moveto",
            "name": {
              "zh-CN": "失踪伙伴与狗肉传送回身旁 (player.moveto)",
              "en": "Teleport Missing Companion (Dogmeat) to Player"
            },
            "syntax_type": "creation_hex",
            "code": "0001d162.moveto player",
            "desc": "可将狗肉（Dogmeat，ID 0001D162）或走散的同伴传送到玩家面前。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Dogmeat_(Fallout_4)"
          }
        ]
      },
      {
        "category": "⚡ 属性与等级调整 (SPECIAL & Leveling)",
        "commands": [
          {
            "id": "fo4_max_all_special",
            "name": {
              "zh-CN": "力量(Strength)设为10",
              "en": "Set Strength (SPECIAL) to 10"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav strength 10",
            "desc": "该命令只把「力量(Strength)」一项设为10；若要把全部7项SPECIAL都设为10，需要对每一项属性分别执行 player.setav <属性名> 10",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_setlevel_50",
            "name": {
              "zh-CN": "角色等级直升 50 级 (解锁高阶军械与动力甲刷新)",
              "en": "Set Player Level to 50"
            },
            "syntax_type": "creation_hex",
            "code": "player.setlevel 50",
            "desc": "将角色等级设置为 50 级，使商店与战利品池中出现更高等级装备（包括 X-01 动力装甲）的概率提高。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_adv_skill_points",
            "name": {
              "zh-CN": "瞬间赋予 10 点额外特技加点点数 (Perk Points)",
              "en": "Add 10 Perk Points"
            },
            "syntax_type": "creation_hex",
            "code": "cgf \"Game.AddPerkPoints\" 10",
            "desc": "为角色增加 10 点 Perk 点数，可用于点出更多技能。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          }
        ]
      },
      {
        "category": "🌌 场景探索、全图地标与自由运镜摄影 (Dev Room, Exploration & FreeCam)",
        "commands": [
          {
            "id": "fo4_tmm_1",
            "name": {
              "zh-CN": "点亮波士顿联邦大地图所有地标 (tmm 1: 支持快速传送)",
              "en": "Unlock All Map Markers (tmm 1)"
            },
            "syntax_type": "creation_hex",
            "code": "tmm 1",
            "desc": "点亮地图上的全部地标，并解锁对应的快速旅行。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_coc_redrocket",
            "name": {
              "zh-CN": "传送至红火箭维修站基地 (coc RedRocketExt)",
              "en": "Teleport to Red Rocket Truck Stop"
            },
            "syntax_type": "creation_hex",
            "code": "coc RedRocketExt",
            "desc": "将玩家传送到红火箭维修站（Red Rocket Truck Stop）。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_tfc_freecam",
            "name": {
              "zh-CN": "开启自由飞行摄影相机并定格画面 (tfc 1)",
              "en": "Toggle Free Camera (tfc 1)"
            },
            "syntax_type": "creation_hex",
            "code": "tfc 1",
            "desc": "开启自由摄像机并暂停游戏画面，可脱离角色视角自由移动镜头，便于截图。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          },
          {
            "id": "fo4_tm_hide_hud",
            "name": {
              "zh-CN": "隐藏/恢复全部界面 HUD 界面 (无UI纯净截图)",
              "en": "Toggle Menus / Hide HUD (tm)"
            },
            "syntax_type": "creation_hex",
            "code": "tm",
            "desc": "隐藏全屏准星、血条、AP槽与罗盘。(隐藏后按 ~ 盲打 tm 回车即可重新呼出界面)。",
            "framework_required": "None (Native Console)",
            "source": "https://fallout.fandom.com/wiki/Fallout_4_console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "mod_f4se",
        "title": "Fallout 4 Script Extender (F4SE)",
        "author": "F4SE Team",
        "category": "框架 / 前置",
        "desc": "扩展 Fallout 4 脚本功能的工具，是 Place Everywhere、MCM 等许多 Mod 的前置；次世代更新后需要 0.7.2+ 版本的 loader。",
        "dependencies": [
          "None (独立启动器)"
        ],
        "installPath": "<GameRoot>/",
        "installSteps": [
          "下载与当前游戏版本对应的 F4SE 压缩包（次世代版 0.7.2+，旧版/降级版 0.6.23）",
          "将 f4se_loader.exe 与相关 .dll 复制到 Fallout 4 游戏根目录",
          "将 Data/ 文件夹合并进游戏 Data 目录",
          "之后启动游戏请运行 f4se_loader.exe"
        ],
        "isDirect": true,
        "nexusUrl": "https://www.nexusmods.com/fallout4/mods/42147",
        "version": "0.7.9",
        "downloads": "8.7M",
        "endorsements": "102.8K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/ianpatt/f4se/releases/download/v0.6.23/f4se_0_06_23.7z",
        "downloadFilename": "f4se_0_06_23.7z"
      },
      {
        "id": "mod_buffout_4",
        "title": "Buffout 4",
        "author": "Ryan",
        "category": "引擎修复",
        "desc": "修复部分引擎 Bug，并在游戏崩溃时生成 Crash Log，辅助排查是哪个 Mod 或资源导致的问题（日志分析仍需人工判断，不保证完全准确）。",
        "dependencies": [
          "F4SE",
          "xSE Plugin Preloader",
          "Address Library for F4SE Plugins"
        ],
        "installPath": "<GameRoot>/Data/F4SE/Plugins/",
        "installSteps": [
          "使用 MO2 或 Vortex 安装 Buffout 4 及其前置 xSE Plugin Preloader",
          "若发生崩溃，可在 Documents/My Games/Fallout4/F4SE/ 查看 crash-*.log 排查原因"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/fallout4/mods/47359",
        "version": "1.28.6",
        "downloads": "3.4M",
        "endorsements": "40.2K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mod_place_everywhere",
        "title": "Place Everywhere",
        "author": "TheLich",
        "category": "玩法 / 建造",
        "desc": "工房建造 Mod，解除红圈禁止摆放的限制，支持物体穿插、三轴精确旋转（X/Y/Z）与缩放。",
        "dependencies": [
          "F4SE"
        ],
        "installPath": "<GameRoot>/Data/F4SE/Plugins/",
        "installSteps": [
          "确保已安装 F4SE",
          "通过模组管理器安装 Place Everywhere",
          "进入建造模式后，按 F1 切换碰撞检测，按 F2 切换贴合吸附"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/fallout4/mods/9424",
        "version": "1.22.1.1240",
        "downloads": "7.2M",
        "endorsements": "120.4K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mod_sim_settlements_2",
        "title": "Sim Settlements 2",
        "author": "Sim Settlements Team",
        "category": "玩法 / 聚落",
        "desc": "聚落建造系统重做的 Mod，为 Fallout 4 增加城市模拟玩法，包含主线剧情与多名有配音的 NPC。",
        "dependencies": [
          "Workshop Framework",
          "HUDFramework"
        ],
        "installPath": "<GameRoot>/Data/",
        "installSteps": [
          "安装前置 Workshop Framework",
          "安装 Sim Settlements 2 及其剧情扩展章节包",
          "在游戏内建造并拾取【ASAM 传感器】以开始第一块规划区"
        ],
        "isDirect": false,
        "nexusUrl": "https://www.nexusmods.com/fallout4/mods/47976",
        "version": "3.8.1a",
        "downloads": "4.4M",
        "endorsements": "37.4K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 377160,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/fallout-4-trainer-1768067282/",
      "version": "v1.0-v1.10.980+",
      "optionsCount": 22,
      "lastUpdated": "2024-04-29",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 5",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 6",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 7",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 8",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 9",
              "action": "无限动力装甲核心能量 (Infinite Power Armor Core Power)"
            },
            {
              "key": "Num +",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Minimum Building Requirement"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Infinite Building Size"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "天赋点不减少 (Perk Points Won’t Decrease)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "设置跳跃高度 (Set Jump Height)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "无限行动点 (AP) (Infinite AP)"
            },
            {
              "key": "Num 4",
              "action": "零辐射 (Zero Radiation)"
            },
            {
              "key": "Num 0",
              "action": "无限骇入次数 (Infinite Hacking Attempts)"
            },
            {
              "key": "Num .",
              "action": "简易开锁 (Easy Lock Picking)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.10.984+（未实测）",
    "radarSecretCode": "辐射4",
    "pitfallNote": {
      "title": "老L避坑笔记 (辐射4 次世代更新版 v1.10.984)",
      "tips": [
        "【减少自动更新】：Steam 属性里把更新设成“仅在我启动该游戏时更新”，装了 F4SE 的话日常用 f4se_loader.exe 启动。这只能减少后台更新，不能保证游戏不被更新；更新后 F4SE 和依赖它的 Mod 可能要等作者发新版。",
        "【聚落建造空间不够用】：走到工坊按 ~ 选中工作台（会出现类似 000249dc 的编号）；349 是三角面数量的建造上限，调大它（比如 setav 349 9999999）能放宽建造上限；348 是当前已经用掉的量，想腾地方要把它调小（比如 setav 348 0），调大 348 只会让游戏以为你已经把预算用满，别调反了。"
      ]
    },
    "scenarioBundles": [
      {
        "id": "fo4_starter_bundle",
        "type": "starter",
        "name": "避难所新手起飞包",
        "tag": "👑 萌新首选 · 零门槛",
        "badge": "废土首富",
        "desc": "开启上帝模式 + 获得 10 万瓶盖 + 100 个核聚变核心 + 负重上限提升至 50,000，适合动力装甲长时间探索。",
        "highlights": [
          "tgm 上帝模式（角色免疫伤害，行动点与弹药不受限制）",
          "player.additem f 100000（获得 10 万瓶盖）",
          "player.additem 75fe4 100（获得 100 个满电核聚变核心）",
          "负重上限提升，方便携带动力装甲骨架与 X-01 装甲"
        ],
        "code": "; [老L·极客场景套餐] 辐射4 避难所新手起飞包\ntgm\nplayer.additem f 100000\nplayer.additem 75fe4 100\nplayer.modav carryweight 50000"
      }
    ],
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】辐射4 F4SE 启动说明\necho ========================================================\necho   【老L·单机避坑局】辐射4 F4SE 启动说明\necho   本脚本只检查有没有 f4se_loader.exe，不改任何文件\necho ========================================================\necho.\nif not exist \"Fallout4.exe\" (\n    echo [!] 当前目录下没有 Fallout4.exe，脚本什么都没改。\n    echo     请把本脚本放到 Fallout 4 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nif exist \"f4se_loader.exe\" (\n    echo [+] 找到 f4se_loader.exe：装了 F4SE 的话，日常用它启动游戏。\n) else (\n    echo [i] 没找到 f4se_loader.exe：还没装 F4SE，或者没放在游戏根目录。\n)\necho [i] 想减少自动更新：Steam 库里右键 Fallout 4 → 属性 → 更新，设为【仅在我启动该游戏时更新】。\necho     这只能减少后台更新，不能保证游戏不被更新；更新后 F4SE 和依赖它的 Mod 可能要等作者发新版。\necho [i] 脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Happy Fallout Day!",
    "steamBuildId": "24564252",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-08-18（build 24564252），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先别急着进，等 F4SE 和 F4SE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
    "lastUpdated": "2026-10-20",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-08-18T14:00:28Z",
    "radarFramework": {
      "name": "F4SE",
      "url": "https://f4se.silverlock.org/"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先别急着进，等 F4SE 和 F4SE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
      "en": "After a game update, wait for matching F4SE and F4SE plugin builds before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847286114037070"
  },
  {
    "id": "palworld",
    "rank": 8,
    "title": "Palworld",
    "titles": {
      "en": "Palworld",
      "zh-CN": "幻兽帕鲁",
      "zh-TW": "幻獸帕魯",
      "ja": "パルワールド",
      "ko": "팰월드",
      "ru": "Palworld",
      "de": "Palworld",
      "es": "Palworld"
    },
    "aliases": [
      "帕鲁",
      "幻兽帕鲁",
      "palworld"
    ],
    "developer": "Pocketpair",
    "releaseYear": 2024,
    "genre": "Open World Survival Crafting",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "F10 或 ~ (需安装 RE-UE4SS xinput1_3.dll 注入底层)",
    "consoleEnableGuide": {
      "zh-CN": "【UE4SS 安装与控制台开启指南】\n1. 从 UE4SS 的 GitHub Releases 下载一个正式版本（例如 v3.0.1），解压到游戏目录 Palworld/Pal/Binaries/Win64/；\n2. 确认该目录下出现了 UE4SS.dll 和 mods/ 文件夹（具体还会带哪个注入用的 dll，以你下载的那个版本的说明为准）；\n3. 启动游戏（单人或自己开的本地/专用服务器），按 F10 或 @ 键可以打开 UE4SS 自带的控制台（这是 UE4SS 内置的 ConsoleEnablerMod 解锁的游戏原生控制台）；另外也可以在 UE4SS-settings.ini 里把 GUI 控制台打开，它会作为独立窗口显示；\n4. UE4SS 本身是一个 Lua/蓝图模组平台，自带属性查看编辑器（Live Property Viewer）等调试工具；像生成稀有帕鲁、解锁全图鉴这类具体效果，需要额外装由其他作者做的 Lua 模组才能实现，不是 UE4SS 自己自带的功能。",
      "en": "[Installing UE4SS and Opening the Console]\n1. Download an official UE4SS release (e.g. v3.0.1) from GitHub and extract it into Palworld/Pal/Binaries/Win64/.\n2. Make sure UE4SS.dll and a mods/ folder now exist in that folder (which exact injector file ships alongside depends on the release you grabbed).\n3. Launch the game (singleplayer, or your own local/dedicated server) and press F10 or @ to open UE4SS's built-in console (this is the game's native console, unlocked by UE4SS's bundled ConsoleEnablerMod). You can also enable the separate GUI console window in UE4SS-settings.ini.\n4. UE4SS itself is a Lua/Blueprint modding platform with tools like the Live Property Viewer; specific effects such as spawning rare Pals or unlocking the full Paldex require extra Lua mods made by other authors - UE4SS does not provide those on its own."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Pal\\Content\\Paks\\~mods",
    "mustHaveMods": [
      {
        "name": "Carry Weight Increase",
        "category": "QoL",
        "desc": "提高帕鲁的负重上限，减少因超重导致的多次往返运输",
        "url": "https://www.nexusmods.com/palworld/mods/11"
      },
      {
        "name": "Pal IVs",
        "category": "QoL",
        "desc": "查看帕鲁的个体值、被动词条与隐藏属性"
      },
      {
        "name": "Map Unlocker",
        "category": "Exploration",
        "desc": "解锁全地图的战争迷雾，无需实地探索即可查看地图",
        "url": "https://www.nexusmods.com/palworld/mods/16"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Lock Health (锁定生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Shield (无限护盾)"
      },
      {
        "key": "Num 4",
        "action": "Max Food (食物满值)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 6",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 7",
        "action": "Perfect Body Temperature (体温完美)"
      },
      {
        "key": "Num 8",
        "action": "100% Pal Capture Rate (100% 帕鲁捕获率)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "pal_ue4ss",
        "title": "RE-UE4SS - Mod Loader - Debug Tool - Pak Mod Enabler",
        "author": "UE4SS-RE",
        "category": "Core Framework (核心前置)",
        "desc": "幻兽帕鲁运行 Lua 模组、UI 扩展与控制台命令类 Mod 所需的前置库。",
        "dependencies": [
          "None (Native Injector)"
        ],
        "installPath": "Palworld/Pal/Binaries/Win64/",
        "isDirect": true,
        "installSteps": [
          "1. 点击上方按钮下载 UE4SS_v3.0.1_Palworld.zip 压缩包；",
          "2. 打开游戏安装路径进入 Pal/Binaries/Win64/；",
          "3. 将压缩包内的 UE4SS.dll、xinput1_3.dll 和 mods 文件夹直接解压到该目录；",
          "4. 启动游戏即可生效，按 F10 即可呼出控制面板。"
        ],
        "nexusUrl": "https://github.com/UE4SS-RE/RE-UE4SS",
        "version": "3.0.1",
        "downloadUrl": "https://github.com/UE4SS-RE/RE-UE4SS/releases/download/v3.0.1/UE4SS_v3.0.1.zip",
        "downloadFilename": "UE4SS_v3.0.1.zip"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1623730,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/palworld-trainer/",
      "version": "v1.0+",
      "optionsCount": 48,
      "lastUpdated": "2026-07-10",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": true,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "锁定生命 (Lock Health)"
            },
            {
              "key": "Num 3",
              "action": "无限护盾 (Infinite Shield)"
            },
            {
              "key": "Num 5",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 6",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num *",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num +",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num –",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限装备耐久 (Infinite Equipment Durability)"
            },
            {
              "key": "Alt+Num 1",
              "action": "锁定生命 (Pal: Lock Health)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无限耐力 (Pal: Infinite Stamina)"
            },
            {
              "key": "Alt+Num 5",
              "action": "技能瞬间冷却 (Pal: Instant Skill Cooldown)"
            },
            {
              "key": "Alt+Num 6",
              "action": "无限弹药/无需换弹 (Infinite Ammo/No Reload)"
            },
            {
              "key": "Alt+Num 7",
              "action": "武器瞬间冷却 (Instant Weapon Cooldown)"
            },
            {
              "key": "Shift+F1",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Shift+F2",
              "action": "Edit Max Shield"
            },
            {
              "key": "Shift+F4",
              "action": "修改最大耐力 (Edit Max Stamina)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "食物满值 (Max Food)"
            },
            {
              "key": "Num .",
              "action": "掉落物品倍率 (Drop Item Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "修改物品数量 (Edit Items Amount)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "食物不腐坏 (Food Won’t Spoil)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "无需制作材料 (No Crafting Material Requirements)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "无需建造材料 (No Building Material Requirements)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "快速制作与建造 (Fast Crafting & Building)"
            },
            {
              "key": "Alt+Num 2",
              "action": "食物满值 (Pal: Max Food)"
            },
            {
              "key": "Shift+F3",
              "action": "Edit Max Food"
            },
            {
              "key": "Shift+F6",
              "action": "Edit Max Weight"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 8",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 9",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Alt+Num 0",
              "action": "Edit Stat Points"
            },
            {
              "key": "Alt+Num .",
              "action": "Edit Technology Points"
            },
            {
              "key": "Alt+Num +",
              "action": "Edit Ancient Technology Points"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 9",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "时间流逝速度 (Time Pass Speed)"
            },
            {
              "key": "Ctrl+Num.",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num –",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Alt+Num /",
              "action": "Set AI Speed"
            },
            {
              "key": "Alt+Num *",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Alt+Insert",
              "action": "设置跳跃高度 (Set Jump Height)"
            },
            {
              "key": "Alt+Delete",
              "action": "无限跳跃 (Infinite Jumps)"
            },
            {
              "key": "Shift+F5",
              "action": "Edit Work Speed"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "体温完美 (Perfect Body Temperature)"
            },
            {
              "key": "Num 8",
              "action": "100% 帕鲁捕获率 (100% Pal Capture Rate)"
            },
            {
              "key": "Num 9",
              "action": "100% 稀有帕鲁刷新率 (100% Rare Pal Spawn Rate)"
            },
            {
              "key": "Num 0",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Pal: Max San"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v0.3.x（未实测）",
    "radarSecretCode": "帕鲁",
    "scenarioBundles": [],
    "pitfallNote": {
      "title": "老L避坑笔记 (幻兽帕鲁 樱岛最新版)",
      "tips": [
        "【联机前先移除】：UE4SS 建议只在单人模式或自己开的本地房间里用，能不能被封号没有人能担保。进官方服务器或别人的服务器前，先把 UE4SS 的注入文件移走，别带着它进公开服务器。",
        "【帕鲁骨折/情绪低落急救】：帕鲁心情值（SAN）过低或工作中受伤，会出现骨折（工作/移动速度下降，需要用医疗用品治疗）、虚弱或沮丧（下降幅度更大，需要用高级医疗用品治疗）等状态；在据点放一个温泉，可以帮帕鲁更快恢复 SAN，减少这些状态出现的概率。",
        "【负重过载时的脱困办法】：角色超重后，跑步、跳跃、翻滚、滑翔、下蹲收招等动作会被禁用，走路速度也会变慢；如果人已经扒在墙上可以继续往上爬，抓钩枪也还能正常用来勾住目标点，可以借此脱离卡住的地形，但抓钩本身有 12 秒冷却，不能连续用。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】幻兽帕鲁 UE4SS 检查\necho ========================================================\necho   【老L·单机避坑局】幻兽帕鲁 UE4SS 检查脚本\necho   只检查 UE4SS.dll 在不在，不改任何文件\necho ========================================================\necho.\n\nset \"WIN64=Pal\\Binaries\\Win64\"\nif not exist \"Pal\\Binaries\\Win64\\Palworld-Win64-Shipping.exe\" (\n    echo [!] 当前目录下没有 Pal\\Binaries\\Win64\\Palworld-Win64-Shipping.exe，脚本什么都没改。\n    echo     请把本脚本放到 Palworld 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nset \"UE4SS_DLL=\"\nif exist \"%WIN64%\\ue4ss\\UE4SS.dll\" set \"UE4SS_DLL=%WIN64%\\ue4ss\\UE4SS.dll\"\nif not defined UE4SS_DLL if exist \"%WIN64%\\UE4SS.dll\" set \"UE4SS_DLL=%WIN64%\\UE4SS.dll\"\nif defined UE4SS_DLL (\n    echo [+] 找到 %UE4SS_DLL%。只检查了文件在不在，没检查版本，也没检查能不能加载。\n    echo [i] 游戏内按 F10 试试 UE4SS 菜单。\n) else (\n    echo [!] 没找到 UE4SS.dll：请把 UE4SS 解压到 %WIN64%\\ 。\n)\necho [i] 只在单人模式或自己开的房间里用；进别人的服务器前先把 UE4SS 移走。\necho [i] 脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho.\npause\n",
    "compatibilityStatus": "yellow",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "latestSteamPatch": "Palworld: Side by Side Arrives December 15!",
    "steamBuildId": "25246127",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "风灵月影修改器最后更新于 2026-07-10，早于 Steam 当前版本（2026-09-15，build 25246127），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "小更新一般不用换 UE4SS；大版本更新后先删旧 Mod，等 UE4SS 和 Mod 作者确认适配。",
    "lastUpdated": "2026-10-16",
    "heatTier": "solar",
    "radarReason": "trainer-behind",
    "steamBuildUpdatedAt": "2026-09-15T03:01:22Z",
    "radarFramework": {
      "name": "UE4SS Experimental (Palworld)",
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=3625223587"
    },
    "radarAdvice": {
      "zh-CN": "小更新一般不用换 UE4SS；大版本更新后先删旧 Mod，等 UE4SS 和 Mod 作者确认适配。",
      "en": "Minor patches rarely need a new UE4SS; after major updates, remove old mods and wait for UE4SS and mods to update."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567575831"
  },
  {
    "id": "starfield",
    "rank": 9,
    "title": "Starfield",
    "titles": {
      "en": "Starfield",
      "zh-CN": "星空",
      "zh-TW": "星空",
      "ja": "スターフィールド",
      "ko": "스타필드",
      "ru": "Starfield",
      "de": "Starfield",
      "es": "Starfield"
    },
    "aliases": [
      "星空",
      "starfield"
    ],
    "developer": "Bethesda Game Studios",
    "releaseYear": 2023,
    "genre": "Space Action RPG",
    "steamRating": "61% Mixed",
    "hasConsole": true,
    "consoleShortcut": "~ (波浪键直接唤出 Bethesda Creation 2 原生终端)",
    "consoleEnableGuide": {
      "zh-CN": "【Creation 2 原生控制台与防成就锁死指南】\n1. 键盘按 ~（非美式键盘上可能是同一位置的其它符号键）即可呼出原生控制台；\n2. Bethesda 的引擎只要用过控制台指令，就会把存档标记为已修改并关闭 Steam 成就；想继续拿成就，可以装需要 SFSE 的 Baka Achievement Enabler (SFSE) 模组；\n3. 控制台可以用十六进制的物品 ID 给自己加东西（additem 命令）、用 tcl 关掉碰撞穿墙穿地自由移动、用 slm player <预设ID> 重新进入角色创建界面改背景和特质（特质最多 3 个）等。",
      "en": "[Native Creation 2 Console & Avoiding the Achievement Lock]\n1. Press ~ (or whatever key sits in the same spot on a non-US keyboard) to open the native console.\n2. Bethesda's engine flags your save as modified and turns off Steam achievements the moment you use a console command; to keep earning them, you can install Baka Achievement Enabler (SFSE), which requires SFSE.\n3. The console lets you add items by their hex form ID with additem, fly through walls and terrain with tcl (no-clip), and reopen character creation with 'slm player <preset ID>' to change your background and traits (max 3 traits)."
    },
    "popularCommands": [
      "player.additem 0000000F 1000000",
      "player.additem 0000000A 100",
      "tgm",
      "player.setav carryweight 9999",
      "tcl"
    ],
    "hasMods": true,
    "modInstallPath": "Starfield\\Data",
    "mustHaveMods": [
      {
        "name": "Starfield Script Extender (SFSE)",
        "category": "Core Framework",
        "desc": "星空核心脚本前置",
        "url": "https://www.nexusmods.com/starfield/mods/106"
      },
      {
        "name": "StarUI Inventory",
        "category": "UI Overhaul",
        "desc": "优化物品栏界面显示，更清晰地展示物品的 DPS、价值等信息。",
        "url": "https://www.nexusmods.com/starfield/mods/773"
      },
      {
        "name": "Baka Achievement Enabler (SFSE)",
        "category": "Fix",
        "desc": "使用控制台命令或安装 Mod 后，仍可正常获得 Steam 成就。",
        "url": "https://www.nexusmods.com/starfield/mods/658"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Power (无限电力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Jetpack Boost"
      },
      {
        "key": "Num 5",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 7",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Weapon Energy"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 核心上帝模式 (God Mode & Invulnerability)",
        "commands": [
          {
            "id": "sf_tgm",
            "name": {
              "zh-CN": "开关上帝模式 (tgm)",
              "en": "Toggle God Mode (tgm)"
            },
            "syntax_type": "creation_hex",
            "code": "tgm",
            "desc": "开启后角色生命值、氧气与弹药不受限制，飞船护盾也保持满值；再次输入关闭。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_tim",
            "name": {
              "zh-CN": "真不死模式 (TIM - 真实扣血但绝不死亡)",
              "en": "Toggle Immortal Mode (tim)"
            },
            "syntax_type": "creation_hex",
            "code": "tim",
            "desc": "角色仍会正常受到伤害，但生命值不会降到 0 以下而倒下，保留战斗的紧张感。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_tcl",
            "name": {
              "zh-CN": "自由飞行与穿墙模式 (TCL - 脱离卡死探图)",
              "en": "Toggle Collision (tcl)"
            },
            "syntax_type": "creation_hex",
            "code": "tcl",
            "desc": "关闭物理碰撞体积，角色可自由在空中悬浮穿墙，探索被锁闭的隐秘房间与卡死解救。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_tcai",
            "name": {
              "zh-CN": "关闭所有敌人战斗仇恨 AI (停火木桩模式)",
              "en": "Toggle Combat AI (tcai)"
            },
            "syntax_type": "creation_hex",
            "code": "tcai",
            "desc": "全局冻结所有太空海盗与敌对生物的攻击判定，敌人将站立不动任由测试武器。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          }
        ]
      },
      {
        "category": "🚀 飞船维修与部件补给 (Ship Repair & Parts)",
        "commands": [
          {
            "id": "sf_ship_repair",
            "name": {
              "zh-CN": "获取飞船零件维修套件 x50",
              "en": "Give 50 Ship Repair Parts"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0003FB19 50",
            "desc": "在太空中按 O 键即可消耗零件快速修复破损的飞船船体装甲。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Ship_Parts"
          }
        ]
      },
      {
        "category": "🧬 角色外观、特质与等级调整 (Traits, Background & Leveling)",
        "commands": [
          {
            "id": "sf_show_race_menu",
            "name": {
              "zh-CN": "随时重新打开整容与特质捏脸界面",
              "en": "Show Race & Trait Menu"
            },
            "syntax_type": "creation_hex",
            "code": "showracemenu",
            "desc": "无视所在星系随时开启角色捏脸、体型调整、背景身份与初始特质重新选择面板。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_add_trait_hero",
            "name": {
              "zh-CN": "添加特质：英雄崇拜 (获得狂热粉丝NPC)",
              "en": "Add Trait: Hero Worshipped"
            },
            "syntax_type": "creation_hex",
            "code": "player.addperk 00227FD9",
            "desc": "添加该特质后会获得一位会不定期出现并送礼物的「狂热粉丝」NPC，但他也会频繁打扰你。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Hero_Worshipped"
          },
          {
            "id": "sf_add_trait_home",
            "name": {
              "zh-CN": "添加特质：梦想家园 (获得Nesoi住宅)",
              "en": "Add Trait: Dream Home"
            },
            "syntax_type": "creation_hex",
            "code": "player.addperk 00227FDF",
            "desc": "添加该特质后，可在奥林匹斯星系的 Nesoi 获得一套自有住宅；需以每周 500 信用点的方式偿还共 12.5 万信用点的贷款。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Dream_Home_(Trait)"
          },
          {
            "id": "sf_set_level_60",
            "name": {
              "zh-CN": "角色等级直接设定为 Lv60",
              "en": "Set Player Level to 60"
            },
            "syntax_type": "creation_hex",
            "code": "player.setlevel 60",
            "desc": "将角色等级设置为 60 级，使更高阶的装备与传奇武器在战利品与商店中出现的概率提高。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          }
        ]
      },
      {
        "category": "💰 信用币财富、开锁数码撬棒与负重 (Credits, Digipicks & Carry Weight)",
        "commands": [
          {
            "id": "sf_add_credits_1m",
            "name": {
              "zh-CN": "获得 1,000,000 信用币",
              "en": "Add 1,000,000 Credits"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000F 1000000",
            "desc": "向背包增加 1,000,000 信用币。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_add_digipicks",
            "name": {
              "zh-CN": "获得数码撬棒 x100 (开锁小游戏备用)",
              "en": "Add 100 Digipicks"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000000A 100",
            "desc": "向背包增加 100 个数码撬棒，用于开锁小游戏中的试错消耗。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_carry_weight_max",
            "name": {
              "zh-CN": "角色随身负重上限提升至 9,999",
              "en": "Set Player Carry Weight to 9,999"
            },
            "syntax_type": "creation_hex",
            "code": "player.setav carryweight 9999",
            "desc": "将角色负重上限设置为 9,999，基本不会再因超重而减速。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_pay_bounty",
            "name": {
              "zh-CN": "清除当前目标所属阵营的通缉赏金 (player.paycrimegold)",
              "en": "Clear Faction Bounty"
            },
            "syntax_type": "creation_hex",
            "code": "player.paycrimegold 0 0",
            "desc": "支付当前目标所属阵营的通缉赏金（信用点从库存中扣除）；0 0 表示不进监狱也不没收赃物。每次只结清目标所属的那一个阵营，不会清除其他阵营的通缉。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_unlock_target",
            "name": {
              "zh-CN": "强制解锁准星所指之门/保险箱",
              "en": "Unlock Target Door / Safe"
            },
            "syntax_type": "creation_hex",
            "code": "unlock",
            "desc": "控制台开启时用鼠标点击锁住的门或容器，输入 unlock 即可直接解锁。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          }
        ]
      },
      {
        "category": "🔫 传奇金色武器与高科技词条附魔 (Legendary Weapons & Weapon Mods)",
        "commands": [
          {
            "id": "sf_weapon_hardtarget",
            "name": {
              "zh-CN": "获得硬靶高精狙击步枪 (Hard Target)",
              "en": "Give Hard Target Sniper Rifle"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000546CC 1",
            "desc": "Combatech 制造的 .50 口径弹药步枪，基础伤害较高。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Hard_Target"
          },
          {
            "id": "sf_weapon_inflictor",
            "name": {
              "zh-CN": "获得瓦鲁恩折磨者粒子束步枪",
              "en": "Give Va'ruun Inflictor Particle Rifle"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0026D8A0 1",
            "desc": "瓦鲁恩教派制造的粒子束步枪，兼具物理与能量伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Va%27ruun_Inflictor"
          },
          {
            "id": "sf_weapon_bigbang",
            "name": {
              "zh-CN": "获得大爆炸粒子束霰弹枪 (Big Bang)",
              "en": "Give Big Bang Shotgun"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0026D963 1",
            "desc": "Combatech 制造的粒子束霰弹枪，近距离伤害较高。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Big_Bang"
          },
          {
            "id": "sf_attach_instigating",
            "name": {
              "zh-CN": "给手中武器附魔词条：煽动 (满血目标伤害翻倍)",
              "en": "Attach Mod: Instigating (Double Damage)"
            },
            "syntax_type": "creation_hex",
            "code": "player.attachmod 000F2012",
            "desc": "为当前武器附加传奇词条【煽动】：若目标生命值为满，造成 2 倍伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Effects"
          }
        ]
      },
      {
        "category": "🛡️ 传奇宇航服、头盔与深度强化 (Legendary Spacesuits & Helmets)",
        "commands": [
          {
            "id": "sf_suit_starborn",
            "name": {
              "zh-CN": "获得星裔天相战甲 (NG+1 周目开始获得)",
              "en": "Give Starborn Spacesuit Astra"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0012E187 1",
            "desc": "进入新游戏+（NG+1）周目开始时获得的一体式宇航服，各项防护数值均衡且较高。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Starborn_Spacesuit_Astra"
          },
          {
            "id": "sf_suit_mantis",
            "name": {
              "zh-CN": "获得蝠鲼传奇宇航服 (完成蝠鲼基地据点后获得)",
              "en": "Give Mantis Spacesuit"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 00226299 1",
            "desc": "完成「蝠鲼的巢穴」任务后，在蝠鲼秘密基地获得的全套宇航服之一。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Mantis_Spacesuit"
          },
          {
            "id": "sf_helmet_mercenary",
            "name": {
              "zh-CN": "佣兵太空头盔",
              "en": "Mercenary Space Helmet"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0016E0B5 1",
            "desc": "获得佣兵太空头盔（Mercenary Space Helmet）",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Mercenary_Space_Helmet"
          },
          {
            "id": "sf_attach_chameleon",
            "name": {
              "zh-CN": "伪装",
              "en": "Camouflaged"
            },
            "syntax_type": "creation_hex",
            "code": "player.attachmod 0019AFF2",
            "desc": "为防具附加「伪装」效果：潜行且静止不动时近乎隐形",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Effects"
          }
        ]
      },
      {
        "category": "🌌 星图探索与镜头/时间控制 (Star Map, Camera & Time)",
        "commands": [
          {
            "id": "sf_tmm_all",
            "name": {
              "zh-CN": "点亮星图全部地标与着陆点 (TMM 1)",
              "en": "Show All Map Markers (tmm 1)"
            },
            "syntax_type": "creation_hex",
            "code": "tmm 1",
            "desc": "点亮星系图与星球表面全部探索标、外星神庙、研究站与隐秘城市，随时随地直接传送。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_set_timescale",
            "name": {
              "zh-CN": "将星空世界昼夜流速设定为真实 1:1 时间",
              "en": "Set Real-time Timescale (1:1)"
            },
            "syntax_type": "creation_hex",
            "code": "set timescale to 1",
            "desc": "将昼夜更替速度放慢至与现实时间 1:1 同步，静静欣赏深空星球日出日落与恒星环日升腾。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_tm_toggle",
            "name": {
              "zh-CN": "隐藏/恢复全部界面 HUD (纯净4K太空截图)",
              "en": "Toggle Menus / HUD (tm)"
            },
            "syntax_type": "creation_hex",
            "code": "tm",
            "desc": "隐藏或恢复血条、氧气表、指南针与准星等界面元素，便于截图。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Console"
          },
          {
            "id": "sf_kah_enemies",
            "name": {
              "zh-CN": "击杀视野内所有敌对目标 (kah)",
              "en": "Kill All Hostiles (kah)"
            },
            "syntax_type": "creation_hex",
            "code": "kah",
            "desc": "立即杀死当前场景中处于战斗状态的所有敌对目标。",
            "framework_required": "None (Native Console)",
            "source": "https://starfield.fandom.com/wiki/Help_command"
          }
        ]
      },
      {
        "category": "🛠️ 哨站建材与稀有矿物补给 (Outpost Resources & Exotic Mats)",
        "commands": [
          {
            "id": "sf_res_iron",
            "name": {
              "zh-CN": "获得铁矿原料 x500 (哨站框架结构基础)",
              "en": "Give 500 Iron Ore"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000556E 500",
            "desc": "大量补充建造哨站气闸舱、停机坪与工业货柜最基础的钢结构钢铁矿石。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_res_aluminum",
            "name": {
              "zh-CN": "获得铝矿原料 x500 (风力发电机与太阳能板)",
              "en": "Give 500 Aluminum"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000557D 500",
            "desc": "哨站能源系统与固态储水罐最核心轻质金属材料。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_res_titanium",
            "name": {
              "zh-CN": "获得钛金属 x300 (高强度精密机械制造)",
              "en": "Give 300 Titanium"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 0000556D 300",
            "desc": "用于制造高科技军工武器配件与强化哨站防御炮塔的高刚度耐高温钛合金。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_res_adhesive",
            "name": {
              "zh-CN": "获得粘合剂 x300 (枪械改装最稀缺战略材料)",
              "en": "Give 300 Adhesives"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000055B1 300",
            "desc": "所有枪械瞄准镜、枪口消音器与弹匣扩容改装中最容易匮乏的稀缺天然粘着原料。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          },
          {
            "id": "sf_res_sealant",
            "name": {
              "zh-CN": "获得密封剂 x300 (防化舱与居住舱气密胶)",
              "en": "Give 300 Sealants"
            },
            "syntax_type": "creation_hex",
            "code": "player.additem 000055CC 300",
            "desc": "用于密封哨站走廊与太空服隔绝层的高分子密封材料。",
            "framework_required": "None (Native Console)",
            "source": "https://starfieldwiki.net/wiki/Starfield:Miscellaneous_Items"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "sfse_core",
        "title": "Starfield Script Extender (SFSE)",
        "author": "SFSE Team",
        "category": "框架 / 前置",
        "desc": "扩展 Starfield 脚本能力的工具，是许多 UI 与玩法类 Mod 的前置；游戏更新后需要等待作者更新对应版本。",
        "dependencies": [
          "None (Native Extender)"
        ],
        "installPath": "Starfield/ (游戏根目录)",
        "isDirect": false,
        "installSteps": [
          "1. 点击按钮直接下载 sfse_0_02_14.7z 压缩包；",
          "2. 打开 Starfield 游戏安装根目录 (包含 Starfield.exe 的位置)；",
          "3. 将压缩包内的 sfse_*.dll 与 sfse_loader.exe 解压到根目录；",
          "4. 后续启动游戏请直接双击运行 sfse_loader.exe 即可。"
        ],
        "nexusUrl": "https://www.nexusmods.com/starfield/mods/106",
        "version": "0.2.21",
        "downloads": "3.2M",
        "endorsements": "40.2K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "starfield_community_patch",
        "title": "Starfield Community Patch (SFCP)",
        "author": "Starfield Modding Community",
        "category": "漏洞修复",
        "desc": "由社区开发者维护的综合性漏洞修复 Mod，用于修复游戏中的任务、NPC 与其他已知问题。",
        "dependencies": [
          "SFSE"
        ],
        "installPath": "Starfield/Data/",
        "isDirect": false,
        "installSteps": [
          "1. 下载压缩包解压出 StarfieldCommunityPatch.esm；",
          "2. 放入 Starfield/Data/ 文件夹；",
          "3. 在游戏主菜单 Mods 选项卡中勾选启用该 ESM。"
        ],
        "nexusUrl": "https://www.nexusmods.com/starfield/mods/1",
        "version": "1.0.0",
        "downloads": "445.1K",
        "endorsements": "8.8K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "undelayed_menus",
        "title": "Undelayed Menus",
        "author": "Seb263",
        "category": "界面",
        "desc": "移除打开物品栏、星图与技能界面时约 0.5 秒的淡入动画，使菜单响应更快。",
        "dependencies": [
          "None (SWF Override)"
        ],
        "installPath": "Starfield/Data/Interface/",
        "isDirect": false,
        "installSteps": [
          "1. 下载压缩包解压获取 Interface/ 文件夹；",
          "2. 将其放入 Starfield/Data/ 目录下；",
          "3. 游戏中按 Tab 打开菜单即可感受更快的响应速度。"
        ],
        "nexusUrl": "https://www.nexusmods.com/starfield/mods/404",
        "version": "1.0.6",
        "downloads": "792.5K",
        "endorsements": "14.8K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1716740,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/starfield-trainer/",
      "version": "v1.0-v1.16+",
      "optionsCount": 41,
      "lastUpdated": "2026-04-28",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 5",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 6",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Weapon Energy"
            },
            {
              "key": "Num 9",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 0",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "一击必杀 (One Hit Kills)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "无坠落伤害 (No Fall Damage)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "无限生命 (Spaceship: Infinite Health)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "无限护盾 (Spaceship: Infinite Shield)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "Spaceship: Infinite Weapon Energy"
            },
            {
              "key": "Ctrl+Num +",
              "action": "Spaceship: One Hit Destroy Shield"
            },
            {
              "key": "Alt+Num 6",
              "action": "修改技能点 (Edit Skill Points)"
            },
            {
              "key": "Alt+Num 7",
              "action": "解锁全部技能 (Unlock All Skills)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "修改信用点 (Edit Credits)"
            },
            {
              "key": "Alt+Num 2",
              "action": "物品不减少 (Items Don’t Decrease)"
            },
            {
              "key": "Alt+Num 3",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Alt+Num .",
              "action": "无需制作材料 (No Crafting Material Requirements)"
            },
            {
              "key": "Alt+Num +",
              "action": "Minimum Building Material Requirements"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 4",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 5",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Alt+Num –",
              "action": "Companion Affinity Always Go Up"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "无限电力 (Infinite Power)"
            },
            {
              "key": "Num 4",
              "action": "Infinite Jetpack Boost"
            },
            {
              "key": "Num .",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Num +",
              "action": "All Guns Become Fully Automatic"
            },
            {
              "key": "Num –",
              "action": "100% 暴击率 (100% Critical Chance)"
            },
            {
              "key": "PageUp",
              "action": "Max Equipment Drop Rate"
            },
            {
              "key": "PageDown",
              "action": "Max Legendary Drop Rate"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "无限加速 (Spaceship: Infinite Boost)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "Spaceship: One Hit Destroy Hull"
            },
            {
              "key": "Alt+Num 8",
              "action": "100% Steal Chance"
            },
            {
              "key": "Alt+Num 9",
              "action": "Persuasion Always Succeed"
            },
            {
              "key": "Alt+Num 0",
              "action": "Easy Research"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.14（未实测）",
    "radarSecretCode": "星空",
    "scenarioBundles": [
      {
        "id": "sf_starter_bundle",
        "type": "starter",
        "name": "新手星际启航起飞包",
        "tag": "👑 萌新首选 · 零门槛",
        "badge": "星际起航",
        "desc": "开启上帝模式 + 获得 100 万信用币 + 100 个数码撬棒 + 负重上限提升至 9,999，方便新手开局。",
        "highlights": [
          "上帝模式，角色免疫伤害",
          "1,000,000 信用币，可用于购买飞船",
          "100 个数码撬棒，方便开锁",
          "负重上限 9,999，大幅减少负重限制"
        ],
        "code": "-- [老L·极客场景套餐] 星空 新手星际启航起飞包 (原生控制台，未实测)\ntgm\nplayer.additem 0000000F 1000000\nplayer.additem 0000000A 100\nplayer.setav carryweight 9999"
      }
    ],
    "pitfallNote": {
      "title": "老L避坑笔记 (星空 破碎空间 DLC 完全版)",
      "tips": [
        "【Steam 成就防锁死】：Bethesda 的引擎只要输入过控制台命令，就会把存档标记为 Modded 并关掉 Steam 成就。可以装 Baka Achievement Enabler (SFSE)（需要先装 SFSE），让开过控制台的存档继续拿成就；游戏更新后这个模组可能要等作者适配才能用。",
        "【改船部件重叠报错】：官方造船厂里模块重叠时会提示无法保存。可以装 Ship Builder Tolerance Tweaks，装完后在控制台输入 bat toleranceBig 提高重叠容差，或输入 bat toleranceHuge 基本关闭重叠检查；想复原就输入 bat toleranceReset。",
        "【卡死与任务卡关急救】：若因 NPC 浮空或被锁在门后交不了任务，打开控制台输入 tcl 关掉碰撞穿墙进屋，或用 setstage <任务ID> <阶段号> 直接把卡住的任务推到下一阶段。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】星空 SFSE 启动助手\necho ========================================================\necho   【老L·单机避坑局】星空 SFSE 启动脚本\necho   找到 sfse_loader.exe 就用它启动，找不到就用原版启动\necho ========================================================\necho.\nif not exist \"Starfield.exe\" (\n    echo [!] 当前目录下没有 Starfield.exe，脚本什么都没改。\n    echo     请把本脚本放到 Starfield 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nif exist \"sfse_loader.exe\" (\n    echo [+] 找到 sfse_loader.exe，用它启动游戏 ...\n    start \"\" \"sfse_loader.exe\"\n) else (\n    echo [i] 没找到 sfse_loader.exe，用 Starfield.exe 原版启动 ...\n    start \"\" \"Starfield.exe\"\n)\necho [i] 脚本不备份存档；指令没有逐条在游戏里实测，执行前先手动存档。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "New worlds to explore with Starfield Creations!",
    "steamBuildId": "23518663",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-06-11（build 23518663），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先别急着进，等 SFSE 和 SFSE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
    "lastUpdated": "2026-10-15",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-06-11T15:00:15Z",
    "radarFramework": {
      "name": "SFSE",
      "url": "https://github.com/ianpatt/sfse"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先别急着进，等 SFSE 和 SFSE 插件出对应版本再玩；可在 Steam 设成仅在启动时更新。",
      "en": "After a game update, wait for matching SFSE and SFSE plugin builds before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1835236783563685"
  },
  {
    "id": "gta-v",
    "rank": 10,
    "title": "Grand Theft Auto V",
    "titles": {
      "en": "Grand Theft Auto V",
      "zh-CN": "侠盗猎车手 5",
      "zh-TW": "俠盜獵車手 5",
      "ja": "グランド・セフト・オートV",
      "ko": "그랜드 테프트 오토 V",
      "ru": "Grand Theft Auto V",
      "de": "Grand Theft Auto V",
      "es": "Grand Theft Auto V"
    },
    "aliases": [
      "gta5",
      "gta",
      "侠盗猎车手",
      "侠盗猎车手5",
      "洛圣都"
    ],
    "developer": "Rockstar Games",
    "releaseYear": 2013,
    "genre": "Open World Action-Adventure",
    "steamRating": "91% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (故事模式原生官方秘籍终端) 或 F4 (ScriptHookV 内置修改菜单)",
    "consoleEnableGuide": {
      "zh-CN": "【单机故事模式指南】\n1. 官方原生秘籍：进入单机故事模式后，按键盘左上角 ~ 键或 / 键呼出输入框，输入全英文秘籍再回车；\n2. ScriptHookV 离线内置菜单：把 ScriptHookV.dll、配套的 dinput8.dll（ASI 加载器）以及 NativeTrainer.asi 放进 GTA5 游戏根目录（与 GTA5.exe 同目录）；\n3. 在故事模式按 F4 呼出内置的图形化修改菜单（具体操作按键以菜单界面上的提示为准）；\n4. 别带着 ASI 插件或修改器文件进 GTA Online 线上模式，有封号风险。把 dinput8.dll 改名为 .bak 只是停掉 ASI 加载器；mods 文件夹、改过的 rpf 等其它改动要自己移走。",
      "en": "[Story Mode Guide]\n1. Native cheats: in single-player story mode, press ~ or / (top-left of the keyboard) to open the input box, type an all-English cheat phrase, and press Enter.\n2. ScriptHookV's offline built-in menu: put ScriptHookV.dll, its companion dinput8.dll (the ASI loader), and NativeTrainer.asi into the GTA V install folder (same folder as GTA5.exe).\n3. In story mode, press F4 to open the built-in trainer menu (follow the on-screen prompts for its exact controls).\n4. Never take ASI plugins or trainer files into GTA Online - it risks a ban. Renaming dinput8.dll to .bak only disables the ASI loader; you still have to manually remove any other changes yourself (a mods folder, edited .rpf files, etc.)."
    },
    "popularCommands": [
      "PAINKILLER",
      "TURTLE",
      "TOOLUP",
      "COMET",
      "BUZZOFF",
      "LAWYERUP"
    ],
    "hasMods": true,
    "modInstallPath": "Grand Theft Auto V\\scripts",
    "mustHaveMods": [
      {
        "name": "Script Hook V",
        "category": "Core Framework",
        "desc": "附带 Native Trainer 离线菜单，可用于刷出载具等基础功能。",
        "url": "https://www.dev-c.com/gtav/scripthookv/"
      },
      {
        "name": "NaturalVision Evolved",
        "category": "Graphics",
        "desc": "调整天气、光照与夜景等画面效果。",
        "url": "https://www.razedmods.com/gta-v"
      }
    ],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Alt+Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Alt+Num 2",
        "action": "Infinite Vehicle Health (无限载具生命)"
      },
      {
        "key": "Alt+Num 3",
        "action": "Stun Gun Instant Recharge"
      },
      {
        "key": "Alt+Num 4",
        "action": "Infinite Ammo/Grenades (无限弹药/手雷)"
      },
      {
        "key": "Alt+Num 5",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Alt+Num 6",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Alt+Num 7",
        "action": "Infinite Armor (无限护甲)"
      },
      {
        "key": "Alt+Num 8",
        "action": "Infinite Special Ability"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 官方秘籍：无敌与通缉等级 (Invincibility & Wanted Level Cheats)",
        "commands": [
          {
            "id": "gta_cheat_painkiller",
            "name": {
              "zh-CN": "无敌状态 5 分钟 (PAINKILLER)",
              "en": "Invincibility for 5 Mins (PAINKILLER)"
            },
            "syntax_type": "rage_cheat",
            "code": "PAINKILLER",
            "desc": "官方秘籍代码，开启 5 分钟无敌状态，免疫爆炸、枪击和坠落造成的伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          },
          {
            "id": "gta_cheat_turtle",
            "name": {
              "zh-CN": "生命值与重型护甲瞬间补满 (TURTLE)",
              "en": "Max Health & Armor (TURTLE)"
            },
            "syntax_type": "rage_cheat",
            "code": "TURTLE",
            "desc": "瞬间回满角色生命值与护甲至最高等级；如果人在载具中，车辆也会被修复。",
            "framework_required": "None (Native Console)",
            "source": "https://gta.fandom.com/wiki/Cheats_in_GTA_V"
          },
          {
            "id": "gta_cheat_lawyerup",
            "name": {
              "zh-CN": "降低并清除一星通缉度 (LAWYERUP)",
              "en": "Lower Wanted Level (LAWYERUP)"
            },
            "syntax_type": "rage_cheat",
            "code": "LAWYERUP",
            "desc": "官方秘籍代码，每次输入可降低一颗通缉星级，连续输入可逐步清空通缉度。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          },
          {
            "id": "gta_cheat_fugitive",
            "name": {
              "zh-CN": "提升一星通缉等级 (FUGITIVE)",
              "en": "Raise Wanted Level (FUGITIVE)"
            },
            "syntax_type": "rage_cheat",
            "code": "FUGITIVE",
            "desc": "官方秘籍代码，每次输入为角色增加一颗通缉星，引来警方追捕。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          },
          {
            "id": "gta_cheat_powerup",
            "name": {
              "zh-CN": "角色专属特异功能能量槽拉满 (POWERUP)",
              "en": "Recharge Special Ability (POWERUP)"
            },
            "syntax_type": "rage_cheat",
            "code": "POWERUP",
            "desc": "瞬间充满黄色特殊技能槽，随心释放麦克致命射击时缓、小富过弯子弹时间与老崔狂暴减伤。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          }
        ]
      },
      {
        "category": "🔫 原生军火军备与特殊弹药 (Weapons, Ammo & Explosive Punches)",
        "commands": [
          {
            "id": "gta_cheat_toolup",
            "name": {
              "zh-CN": "获取全部武器与弹药 (TOOLUP)",
              "en": "All Weapons & Max Ammo (TOOLUP)"
            },
            "syntax_type": "rage_cheat",
            "code": "TOOLUP",
            "desc": "官方秘籍代码，给予游戏中全部武器及对应弹药。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          },
          {
            "id": "gta_cheat_highex",
            "name": {
              "zh-CN": "开启爆炸子弹 (HIGHEX)",
              "en": "Explosive Bullets (HIGHEX)"
            },
            "syntax_type": "rage_cheat",
            "code": "HIGHEX",
            "desc": "官方秘籍代码，子弹命中目标会产生爆炸，伤害范围更大。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_incendiary",
            "name": {
              "zh-CN": "开启燃烧子弹 (INCENDIARY)",
              "en": "Flame Bullets (INCENDIARY)"
            },
            "syntax_type": "rage_cheat",
            "code": "INCENDIARY",
            "desc": "官方秘籍代码，子弹命中目标会引燃并造成持续燃烧伤害。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_hothands",
            "name": {
              "zh-CN": "近战攻击附带爆炸 (HOTHANDS)",
              "en": "Explosive Melee Attacks (HOTHANDS)"
            },
            "syntax_type": "rage_cheat",
            "code": "HOTHANDS",
            "desc": "官方秘籍代码，近战攻击命中目标会产生爆炸效果。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_deadeye",
            "name": {
              "zh-CN": "瞄准慢动作四段调节 (DEADEYE)",
              "en": "Aiming Slow Motion (DEADEYE)"
            },
            "syntax_type": "rage_cheat",
            "code": "DEADEYE",
            "desc": "官方秘籍代码，举枪瞄准时进入慢动作，最多可连续输入四次加深效果，第四次输入恢复正常速度。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          }
        ]
      },
      {
        "category": "🏎️ 豪车载具召唤与武装直升机 (Vehicle Spawner & Attack Helis)",
        "commands": [
          {
            "id": "gta_cheat_comet",
            "name": {
              "zh-CN": "召唤彗星保时捷跑车 (COMET)",
              "en": "Spawn Comet Sports Car (COMET)"
            },
            "syntax_type": "rage_cheat",
            "code": "COMET",
            "desc": "官方秘籍代码，在角色面前召唤一辆 Comet 跑车。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_rapidgt",
            "name": {
              "zh-CN": "召唤 Rapid GT 跑车 (RAPIDGT)",
              "en": "Spawn Rapid GT Coupe (RAPIDGT)"
            },
            "syntax_type": "rage_cheat",
            "code": "RAPIDGT",
            "desc": "官方秘籍代码，在角色面前召唤一辆 Rapid GT 跑车。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_buzzoff",
            "name": {
              "zh-CN": "召唤秃鹰武装直升机 (BUZZOFF)",
              "en": "Spawn Buzzard Attack Helicopter (BUZZOFF)"
            },
            "syntax_type": "rage_cheat",
            "code": "BUZZOFF",
            "desc": "官方秘籍代码，召唤一架秃鹰武装直升机（配备机枪与导弹）。",
            "framework_required": "None (Native Console)",
            "source": "https://gtabase.com/grand-theft-auto-v/gta-5-cheats-pc-full-list-of-cheat-codes"
          },
          {
            "id": "gta_cheat_barnstorm",
            "name": {
              "zh-CN": "召唤麦拉德特技飞机 (BARNSTORM)",
              "en": "Spawn Mallard Stunt Plane (BARNSTORM)"
            },
            "syntax_type": "rage_cheat",
            "code": "BARNSTORM",
            "desc": "官方秘籍代码，在角色面前召唤一架 Mallard 特技飞机。",
            "framework_required": "None (Native Console)",
            "source": "https://www.pcgamer.com/uk/gta-5-cheats/"
          },
          {
            "id": "gta_cheat_bandit",
            "name": {
              "zh-CN": "召唤 BMX 自行车 (BANDIT)",
              "en": "Spawn BMX Bicycle (BANDIT)"
            },
            "syntax_type": "rage_cheat",
            "code": "BANDIT",
            "desc": "官方秘籍代码，召唤一辆 BMX 自行车；并非越野泥地摩托车（Sanchez，对应代码是 OFFROAD）。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          }
        ]
      },
      {
        "category": "🏃 角色移动能力与世界物理 (Jump, Speed & Physics)",
        "commands": [
          {
            "id": "gta_cheat_hoptoit",
            "name": {
              "zh-CN": "开启超级跳跃 (HOPTOIT)",
              "en": "Super Jump (HOPTOIT)"
            },
            "syntax_type": "rage_cheat",
            "code": "HOPTOIT",
            "desc": "官方秘籍代码，大幅提升角色跳跃高度。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_catchme",
            "name": {
              "zh-CN": "开启快速奔跑 (CATCHME)",
              "en": "Fast Running (CATCHME)"
            },
            "syntax_type": "rage_cheat",
            "code": "CATCHME",
            "desc": "官方秘籍代码，大幅提升角色奔跑速度。",
            "framework_required": "None (Native Console)",
            "source": "https://gta.fandom.com/wiki/Cheats_in_GTA_V"
          },
          {
            "id": "gta_cheat_gotgills",
            "name": {
              "zh-CN": "开启快速游泳能力 (GOTGILLS)",
              "en": "Fast Swimming Ability (GOTGILLS)"
            },
            "syntax_type": "rage_cheat",
            "code": "GOTGILLS",
            "desc": "官方秘籍代码，大幅提升角色游泳速度。",
            "framework_required": "None (Native Console)",
            "source": "https://gta.fandom.com/wiki/Cheats_in_GTA_V"
          },
          {
            "id": "gta_cheat_skydive",
            "name": {
              "zh-CN": "获取跳伞降落伞背包 (SKYDIVE)",
              "en": "Give Parachute Backpack (SKYDIVE)"
            },
            "syntax_type": "rage_cheat",
            "code": "SKYDIVE",
            "desc": "官方秘籍代码，为角色装备一个降落伞。",
            "framework_required": "None (Native Console)",
            "source": "https://gta.fandom.com/wiki/Cheats_in_GTA_V"
          },
          {
            "id": "gta_cheat_skyfall",
            "name": {
              "zh-CN": "高空自由落体 (SKYFALL)",
              "en": "Skyfall from High Altitude (SKYFALL)"
            },
            "syntax_type": "rage_cheat",
            "code": "SKYFALL",
            "desc": "官方秘籍代码，将角色传送到高空后进行无伞自由落体，建议配合无敌状态一起使用。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          }
        ]
      },
      {
        "category": "🌦️ 洛圣都天气、昼夜流速与慢动作 (Weather, Time Scale & Slomo)",
        "commands": [
          {
            "id": "gta_cheat_makeitrain",
            "name": {
              "zh-CN": "切换天气 (MAKEITRAIN)",
              "en": "Change Weather (MAKEITRAIN)"
            },
            "syntax_type": "rage_cheat",
            "code": "MAKEITRAIN",
            "desc": "官方秘籍代码，随机切换洛圣都当前的天气状况。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_snowday",
            "name": {
              "zh-CN": "开启罕见圣诞节暴风雪全城积雪 (SNOWDAY)",
              "en": "Blizzard & Snow Ground (SNOWDAY)"
            },
            "syntax_type": "rage_cheat",
            "code": "SNOWDAY",
            "desc": "使地面变得湿滑，车辆失控打滑漂移；并不会改变天气或让地图真的下雪、被积雪覆盖。",
            "framework_required": "None (Native Console)",
            "source": "https://gta.fandom.com/wiki/Cheats_in_GTA_V"
          },
          {
            "id": "gta_cheat_slowmo",
            "name": {
              "zh-CN": "全局慢动作 (SLOWMO)",
              "en": "Slow Motion World (SLOWMO)"
            },
            "syntax_type": "rage_cheat",
            "code": "SLOWMO",
            "desc": "将全局物理世界降速运行，每输入一次提升一层时缓倍率，第四次输入恢复正常标准流速。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_floater",
            "name": {
              "zh-CN": "月球微重力低引力环境 (FLOATER - 飞车滑翔)",
              "en": "Moon Gravity Physics (FLOATER)"
            },
            "syntax_type": "rage_cheat",
            "code": "FLOATER",
            "desc": "将地球引力骤降为月球低重力，轻微擦碰即可让汽车漂浮翻滚如太空漫步般缓缓降落。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          },
          {
            "id": "gta_cheat_trashed",
            "name": {
              "zh-CN": "召唤垃圾车 (TRASHED)",
              "en": "Spawn Trashmaster Garbage Truck (TRASHED)"
            },
            "syntax_type": "rage_cheat",
            "code": "TRASHED",
            "desc": "官方秘籍代码，召唤一辆 Trashmaster 垃圾车；并非醉酒摇晃视角模式（真正的醉酒秘籍代码是 LIQUOR）。",
            "framework_required": "None (Native Console)",
            "source": "https://www.gtaboom.com/GTA_5_Cheats_PC"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "gta_scripthookv",
        "title": "Script Hook V",
        "author": "Alexander Blade",
        "category": "Core Framework (核心前置)",
        "desc": "GTA V 的脚本插件加载库，是运行 ASI 脚本和大多数离线单机 Mod 菜单的前置库。自带 Native Trainer 离线菜单；进入 GTA Online 多人模式时会自动关闭游戏，不能在线上使用。",
        "dependencies": [
          "None (Native DLL)"
        ],
        "installPath": "Grand Theft Auto V/ (游戏根目录)",
        "isDirect": false,
        "installSteps": [
          "1. 点击下载 ScriptHookV_1.0.3179.0.zip；",
          "2. 打开 GTA 5 安装根目录 (包含 GTA5.exe 的文件夹)；",
          "3. 将 bin/ 目录下的 ScriptHookV.dll、dinput8.dll 和 NativeTrainer.asi 复制到根目录；",
          "4. 进入单机故事模式按 F4 呼出菜单。"
        ],
        "nexusUrl": "https://www.dev-c.com/gtav/scripthookv/",
        "version": "supports build 1.0.3889.0 / 1.0.1158.13 (current)"
      },
      {
        "id": "gta_menyoo_pc",
        "title": "Menyoo PC [SP]",
        "author": "MAFINS",
        "category": "Trainer / Menu",
        "desc": "单机离线功能菜单，可以刷出载具（含线上 DLC 载具）、自定义随从、搭建赛道障碍物，并更换剧情角色外观。",
        "dependencies": [
          "ScriptHookV"
        ],
        "installPath": "Grand Theft Auto V/",
        "isDirect": true,
        "installSteps": [
          "1. 确认已安装 ScriptHookV 前置；",
          "2. 下载压缩包解压获取 menyooStuff 文件夹和 Menyoo.asi；",
          "3. 放入 GTA5 游戏根目录；",
          "4. 故事模式下按 F8 打开图形化菜单。"
        ],
        "nexusUrl": "https://github.com/MAFINS/MenyooSP",
        "version": "v1.8.1",
        "downloadUrl": "https://github.com/MAFINS/MenyooSP/releases/download/v1.8.1/MenyooSP.zip",
        "downloadFilename": "MenyooSP.zip"
      },
      {
        "id": "gta_openiv",
        "title": "OpenIV",
        "author": "OpenIV Team",
        "category": "Mod Tool (工具软件)",
        "desc": "RPF 归档编辑工具，用于安装车辆、材质与音效类 Mod。提供 mods 文件夹机制，替换文件时不会修改游戏原始文件。",
        "dependencies": [
          "None (Stand-alone Tool)"
        ],
        "installPath": "Windows PC",
        "isDirect": false,
        "installSteps": [
          "1. 下载运行 OpenIVSetup.exe 安装工具；",
          "2. 打开 OpenIV 选择 Grand Theft Auto V (Windows)；",
          "3. 点击 Tools -> ASI Manager，全部点击 Install 安装 ASI 驱动；",
          "4. 后续模组放入 mods 文件夹生效，不会修改原始游戏文件。"
        ],
        "nexusUrl": "https://openiv.com",
        "version": "4.1"
      },
      {
        "id": "gta_nve_graphics",
        "title": "NaturalVision Evolved",
        "author": "Razed",
        "category": "Graphics (画面)",
        "desc": "画面重制类 Mod，调整洛圣都的天气、光照、水面反射与夜景效果。",
        "dependencies": [
          "OpenIV",
          "ScriptHookV"
        ],
        "installPath": "Grand Theft Auto V/mods/",
        "isDirect": false,
        "installSteps": [
          "1. 确保安装好 OpenIV 并启用了 ASI 扩展；",
          "2. 打开 OpenIV 点击 Tools -> Package Installer；",
          "3. 选中下载的 NVE_Installer.oiv 并安装到 'mods folder'；",
          "4. 启动游戏查看效果。"
        ],
        "nexusUrl": "https://www.razedmods.com/gta-v"
      }
    ],
    "communityReviews": [],
    "steamAppId": 271590,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/grand-theft-auto-v-trainer-1766066855/",
      "version": "v1.0-v1.69+",
      "optionsCount": 19,
      "lastUpdated": "2024-09-19",
      "platforms": [
        "Steam"
      ],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Alt+Num 2",
              "action": "无限载具生命 (Infinite Vehicle Health)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无限弹药/手雷 (Infinite Ammo/Grenades)"
            },
            {
              "key": "Alt+Num 5",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Alt+Num 6",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Alt+Num 7",
              "action": "无限护甲 (Infinite Armor)"
            },
            {
              "key": "Alt+Num 9",
              "action": "无限氧气 (Infinite Oxygen)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 8",
              "action": "Infinite Special Ability"
            },
            {
              "key": "Alt+Num 0",
              "action": "无通缉等级 (No Wanted Level)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Alt+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Alt+Num +",
              "action": "Set Daytime"
            },
            {
              "key": "Alt+Num –",
              "action": "Timer -10 (Countdown Timer +10) Seconds"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Change Weather"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "传送 (Teleport)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "Undo Teleport"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Alt+Num 3",
              "action": "Stun Gun Instant Recharge"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "慢动作 (Slow Motion)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.0.3179（未实测）",
    "radarSecretCode": "洛圣都",
    "scenarioBundles": [
      {
        "id": "gta_salvation_bundle",
        "type": "salvation",
        "name": "武装直升机追逐套装",
        "tag": "⚔️ 战斗与追逐向组合",
        "badge": "武装对抗",
        "desc": "召唤秃鹰武装直升机，开启高爆子弹 (HIGHEX) 和爆炸近战 (HOTHANDS)，并用两次 FUGITIVE 将通缉等级提高 2 星。",
        "highlights": [
          "召唤秃鹰武装直升机",
          "HIGHEX：子弹命中后产生爆炸",
          "HOTHANDS：近战攻击附带爆炸",
          "两次 FUGITIVE 提升 2 星通缉等级"
        ],
        "code": "-- [老L·极客场景套餐] GTA5 六星狂暴大逃杀激战包\nBUZZOFF\nHIGHEX\nHOTHANDS\nFUGITIVE\nFUGITIVE"
      },
      {
        "id": "gta_godmode_bundle",
        "type": "godmode",
        "name": "高空跳跃漫游套装",
        "tag": "⚡ 探索向组合",
        "badge": "自由漫游",
        "desc": "传送到高空自由落体 (SKYFALL)，配合超级跳跃 (HOPTOIT)、月球重力 (FLOATER)、路面打滑 (SNOWDAY) 与 5 分钟无敌 (PAINKILLER) 一起使用，方便在洛圣都到处探索。",
        "highlights": [
          "SKYFALL：传送至高空后自由落体",
          "HOPTOIT：大幅提升跳跃高度",
          "FLOATER：切换为月球低重力",
          "SNOWDAY：路面变得湿滑打滑",
          "PAINKILLER：5 分钟无敌状态"
        ],
        "code": "-- [老L·极客场景套餐] GTA5 超自然空中飞仙终极漫游包\nSKYFALL\nHOPTOIT\nFLOATER\nSNOWDAY\nPAINKILLER"
      }
    ],
    "pitfallNote": {
      "title": "老L避坑笔记 (GTA 5 故事模式)",
      "tips": [
        "【进线上前】：Rockstar 对 GTA Online 的内存注入查得很严。进线上模式前，把游戏根目录的 dinput8.dll 改名为 dinput8.dll.bak（停掉 ASI 加载器），mods 文件夹、改过的 rpf 等其它改动也要自己移走；没有人能担保不会被封号。",
        "【故事模式股票机制】：麦克的莱斯特刺杀任务别提前做。按游戏维基整理的测试数据，建议打完《大结局》任一结局线拿到分成后，再分批接暗杀任务、把三位角色的钱提前压在对应股票上，等涨幅出现再卖（例如 Vice 任务后对应股票大约涨 25%~33%，Bus 任务后对应股票涨幅能接近翻倍）。另外游戏对单个角色的现金有 2,147,483,648 美元（约 21.47 亿）的硬性上限，这是 32 位整数导致的，超过这个数游戏就会开始出错，钱也滚不上去了。",
        "【打不开 F4 菜单】：按 F4 没反应，通常是缺少 Visual C++ 2015~2022 运行库或者 DirectX 组件导致 ASI 插件加载不了。去微软官网重新装一遍 Visual C++ 运行库和 DirectX 再试。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】GTA5 ASI 加载器开关\necho ========================================================\necho   【老L·单机避坑局】GTA5 ASI 加载器开关脚本\necho   把 dinput8.dll 改名为 dinput8.dll.bak 来停用，或改回来启用\necho ========================================================\necho.\nif not exist \"GTA5.exe\" (\n    echo [!] 当前目录下没有 GTA5.exe，脚本什么都没改。\n    echo     请把本脚本放到 Grand Theft Auto V 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\nset \"MODE=\"\nif exist \"dinput8.dll\" set \"MODE=on\"\nif not defined MODE if exist \"dinput8.dll.bak\" set \"MODE=off\"\nif not defined MODE (\n    echo [i] 没有 dinput8.dll，也没有 dinput8.dll.bak：没装 ASI 加载器，脚本什么都没改。\n    echo.\n    pause\n    exit /b\n)\n\nset \"choice=\"\nif \"%MODE%\"==\"on\" echo [当前状态] 有 dinput8.dll：ASI 加载器会加载 ScriptHookV 等插件，只能玩故事模式。\nif \"%MODE%\"==\"on\" set /p \"choice=把 dinput8.dll 改名为 dinput8.dll.bak、停用 ASI 加载器？输入 Y 确认: \"\nif \"%MODE%\"==\"off\" echo [当前状态] 只有 dinput8.dll.bak：ASI 加载器已停用。\nif \"%MODE%\"==\"off\" set /p \"choice=把 dinput8.dll.bak 改回 dinput8.dll、重新启用 ASI 加载器？输入 Y 确认: \"\n\nif /i not \"%choice%\"==\"Y\" (\n    echo [i] 没有输入 Y，脚本什么都没改。\n    echo.\n    pause\n    exit /b\n)\n\nif \"%MODE%\"==\"on\" ren \"dinput8.dll\" \"dinput8.dll.bak\"\nif \"%MODE%\"==\"off\" ren \"dinput8.dll.bak\" \"dinput8.dll\"\n\nif exist \"dinput8.dll\" (\n    echo [结果] 现在有 dinput8.dll：ASI 加载器会被加载，故事模式按 F4 试试菜单。\n) else (\n    echo [结果] 现在没有 dinput8.dll：ASI 加载器不会被加载。\n)\necho.\necho ========================================================\necho  [i] 这个脚本只改 dinput8.dll 这一个文件的名字。\necho      其它改过的文件（mods 文件夹、改过的 rpf 等）它不管；进 GTA Online 前要自己全部移走，有封号风险。\necho      脚本不备份存档，改之前先手动备份。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Enjoy the Holidays in GTA Online with a Free Maibatsu MonstroCiti",
    "steamBuildId": "24129523",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-07-14（build 24129523），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后等 Script Hook V 出对应版本再用脚本 Mod；在线模式带 BattlEye，别用 Mod/修改器。",
    "lastUpdated": "2026-10-11",
    "heatTier": "solar",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-07-14T09:01:57Z",
    "radarFramework": {
      "name": "Script Hook V",
      "url": "https://www.dev-c.com/gtav/scripthookv/"
    },
    "radarAdvice": {
      "zh-CN": "更新后等 Script Hook V 出对应版本再用脚本 Mod；在线模式带 BattlEye，别用 Mod/修改器。",
      "en": "After updates, wait for a matching Script Hook V. GTA Online uses BattlEye: never use mods or trainers online."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567577386"
  },
  {
    "id": "rdr2",
    "rank": 11,
    "title": "Red Dead Redemption 2",
    "titles": {
      "en": "Red Dead Redemption 2",
      "zh-CN": "荒野大镖客：救赎 2",
      "zh-TW": "荒野大镖客：救赎 2",
      "ja": "Red Dead Redemption 2",
      "ko": "Red Dead Redemption 2",
      "ru": "Red Dead Redemption 2",
      "de": "Red Dead Redemption 2",
      "es": "Red Dead Redemption 2"
    },
    "aliases": [
      "大表哥2",
      "大表哥",
      "大镖客2",
      "大镖客",
      "荒野大镖客",
      "荒野大镖客2",
      "rdr2"
    ],
    "developer": "Rockstar Games",
    "releaseYear": 2018,
    "genre": "Open World Western RPG",
    "steamRating": "92% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "F5 (ScriptHookRDR2 原生离线修改器) 或 游戏内设置-作弊码",
    "consoleEnableGuide": {
      "zh-CN": "【单机故事模式指南】\n1. 官方秘籍输入：进入故事模式 -> 按 Esc 打开暂停菜单 -> 选择【设置 (Settings)】-> 在设置界面右下角进入【作弊 (Cheats)】列表 -> 输入对应英文短语并回车；成功输入一次后，之后可以直接在列表里开关这个作弊；\n2. ScriptHookRDR2 + Rampage Trainer 离线内置菜单：把 ScriptHookRDR2.dll、dinput8.dll（或其它兼容的 ASI Loader）以及 Rampage Trainer 的 Rampage.asi 和 RampageFiles 文件夹解压到游戏根目录（与 RDR2.exe 同目录）；\n3. 启动故事模式按 F5 键唤出 Rampage 的图形修改菜单，小键盘 8/2/4/6 控制方向，Enter 确认，小键盘 0 返回（这些按键都可以在 Settings.json 或游戏内设置里改）；\n4. 别带着 Mod 进 RDO 线上模式，有封号风险。把 dinput8.dll 改名为 .bak 只是停掉 ASI 加载器，其它改过的文件要自己移走。",
      "en": "[Story Mode Guide]\n1. Native cheats: in story mode, press Esc to open the pause menu -> go to Settings -> open the Cheats list from the bottom-right prompt -> type the English cheat phrase and press Enter. Once you've entered a cheat successfully, you can just toggle it on or off in the list afterward.\n2. ScriptHookRDR2 + Rampage Trainer's offline built-in menu: put ScriptHookRDR2.dll, dinput8.dll (or another compatible ASI loader), and Rampage Trainer's Rampage.asi and RampageFiles folder into the game's install folder (same folder as RDR2.exe).\n3. In story mode, press F5 to open Rampage's trainer menu; Numpad 8/2/4/6 moves the cursor, Enter selects, and Numpad 0 goes back (all of these keys can be changed in Settings.json or the in-game settings).\n4. Never take mods into RDO online - it risks a ban. Renaming dinput8.dll to .bak only disables the ASI loader; you still have to manually remove any other changed files yourself."
    },
    "popularCommands": [
      "You want freedom",
      "You flourish before you die",
      "Seek all the bounty of this place",
      "Greed is American virtue"
    ],
    "hasMods": true,
    "modInstallPath": "Red Dead Redemption 2\\lml",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Dead Eye"
      },
      {
        "key": "Num 4",
        "action": "Infinite Horse Health (无限马匹生命)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Horse Stamina (无限马匹耐力)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 7",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Items (无限物品)"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 核心秘籍合集 (Core Cheats)",
        "commands": [
          {
            "id": "rdr_cheat_freedom",
            "name": {
              "zh-CN": "降低通缉等级 (You want freedom)",
              "en": "Lower Wanted Level (You want freedom)"
            },
            "syntax_type": "rage_cheat",
            "code": "You want freedom",
            "desc": "官方秘籍短语，降低亚瑟当前的通缉星级。",
            "framework_required": "None (Native Console)",
            "source": "https://www.shacknews.com/article/108219/full-cheat-codes-list-in-red-dead-redemption-2"
          },
          {
            "id": "rdr_cheat_flourish",
            "name": {
              "zh-CN": "三核心瞬间回满 (You flourish before you die)",
              "en": "Refill All Bars (You flourish before you die)"
            },
            "syntax_type": "rage_cheat",
            "code": "You flourish before you die",
            "desc": "官方秘籍短语，立即回满生命、体力与死神之眼三项状态槽。",
            "framework_required": "None (Native Console)",
            "source": "https://www.shacknews.com/article/108219/full-cheat-codes-list-in-red-dead-redemption-2"
          },
          {
            "id": "rdr_cheat_deadeye",
            "name": {
              "zh-CN": "无限死神之眼 (Be greedy only for foresight)",
              "en": "Infinite Dead Eye"
            },
            "syntax_type": "rage_cheat",
            "code": "Be greedy only for foresight",
            "desc": "官方秘籍短语，死神之眼子弹时间效果不再消耗，可持续使用。",
            "framework_required": "None (Native Console)",
            "source": "https://www.powerpyx.com/red-dead-redemption-2-cheats/"
          },
          {
            "id": "rdr_cheat_stealth",
            "name": {
              "zh-CN": "解锁潜行武器 (Death is silence)",
              "en": "Stealth Weapons (Death is silence)"
            },
            "syntax_type": "rage_cheat",
            "code": "Death is silence",
            "desc": "官方秘籍短语，解锁一套潜行武器：弓、火瓶、飞斧、飞刀与砍刀。",
            "framework_required": "None (Native Console)",
            "source": "https://www.powerpyx.com/red-dead-redemption-2-cheats/"
          }
        ]
      },
      {
        "category": "💰 现金 (Money)",
        "commands": [
          {
            "id": "rdr_cheat_greed",
            "name": {
              "zh-CN": "获取 $500 现金 (Greed is now a virtue)",
              "en": "Give $500 Cash (Greed is now a virtue)"
            },
            "syntax_type": "rage_cheat",
            "code": "Greed is now a virtue",
            "desc": "官方原生秘籍代码，亚瑟钱包直接入账 500 美元纸钞，可连续多次输入叠加。",
            "framework_required": "None (Native Console)",
            "source": "https://www.powerpyx.com/red-dead-redemption-2-cheats/"
          }
        ]
      },
      {
        "category": "🐎 马匹默契度 (Horse Bonding)",
        "commands": [
          {
            "id": "rdr_cheat_kingdom_horse",
            "name": {
              "zh-CN": "提升马匹默契度 (My kingdom is a horse)",
              "en": "Increase Horse Bonding"
            },
            "syntax_type": "rage_cheat",
            "code": "My kingdom is a horse",
            "desc": "官方原生秘籍代码，立即提升所有坐骑的默契等级，默契等级越高可解锁更多骑术动作。",
            "framework_required": "None (Native Console)",
            "source": "https://www.pcgamesn.com/red-dead-redemption-2/rdr2-cheats-pc"
          }
        ]
      },
      {
        "category": "🔫 武器套装与弹药 (Weapon Sets & Ammo)",
        "commands": [
          {
            "id": "rdr_cheat_simple_life",
            "name": {
              "zh-CN": "获取全套基础西部武器库 (A simple life, a beautiful death)",
              "en": "Basic Weapons Arsenal"
            },
            "syntax_type": "rage_cheat",
            "code": "A simple life, a beautiful death",
            "desc": "官方秘籍短语，获得基础武器：卡特曼左轮手枪、兰开斯特连发枪与春田步枪（并非双管霰弹枪）。",
            "framework_required": "None (Native Console)",
            "source": "https://www.pcgamesn.com/red-dead-redemption-2/rdr2-cheats-pc"
          },
          {
            "id": "rdr_cheat_history_fools",
            "name": {
              "zh-CN": "解锁神枪手武器 (History is written by fools)",
              "en": "Gunslinger Weapons (History is written by fools)"
            },
            "syntax_type": "rage_cheat",
            "code": "History is written by fools",
            "desc": "官方秘籍短语，解锁 Schofield 左轮手枪、双动左轮手枪与双管霰弹枪。",
            "framework_required": "None (Native Console)",
            "source": "https://www.pcgamesn.com/red-dead-redemption-2/rdr2-cheats-pc"
          },
          {
            "id": "rdr_cheat_abundance",
            "name": {
              "zh-CN": "无限弹药储备补给 (Abundance is the dullest desire)",
              "en": "Infinite Ammo Supply"
            },
            "syntax_type": "rage_cheat",
            "code": "Abundance is the dullest desire",
            "desc": "官方秘籍短语，子弹数量变为无限，不会再减少。",
            "framework_required": "None (Native Console)",
            "source": "https://www.shacknews.com/article/108219/full-cheat-codes-list-in-red-dead-redemption-2"
          }
        ]
      },
      {
        "category": "⭐ 荣誉值与通缉等级 (Honor & Wanted Level)",
        "commands": [
          {
            "id": "rdr_cheat_virtue",
            "name": {
              "zh-CN": "提升荣誉值至最高 (Virtue unearned is not virtue)",
              "en": "Max Honor Level (Virtue unearned is not virtue)"
            },
            "syntax_type": "rage_cheat",
            "code": "Virtue unearned is not virtue",
            "desc": "官方原生秘籍代码，立即将荣誉值提升至最高等级。",
            "framework_required": "None (Native Console)",
            "source": "https://www.powerpyx.com/red-dead-redemption-2-cheats/"
          },
          {
            "id": "rdr_cheat_punishment",
            "name": {
              "zh-CN": "提升通缉等级 (You want punishment)",
              "en": "Increase Wanted Level (You want punishment)"
            },
            "syntax_type": "rage_cheat",
            "code": "You want punishment",
            "desc": "官方秘籍短语，立即提升当前通缉等级。",
            "framework_required": "None (Native Console)",
            "source": "https://www.shacknews.com/article/108219/full-cheat-codes-list-in-red-dead-redemption-2"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "rdr2_scripthook",
        "title": "Script Hook RDR2",
        "author": "Alexander Blade",
        "category": "Core Framework (核心前置)",
        "desc": "荒野大镖客2运行任何 ASI 模组、刷车刷马工具与离线菜单的核心前置（第三方工具，不是官方的）。只在故事模式用，进线上前把它移走。",
        "dependencies": [
          "None (Native DLL)"
        ],
        "installPath": "Red Dead Redemption 2/ (游戏根目录)",
        "isDirect": false,
        "installSteps": [
          "1. 点击下载 ScriptHookRDR2_1.0.1491.17.zip 压缩包；",
          "2. 打开 RDR2 游戏安装根目录 (包含 RDR2.exe 的目录)；",
          "3. 将压缩包内 bin/ 目录下的 ScriptHookRDR2.dll、dinput8.dll 以及 NativeTrainer.asi 复制进去；",
          "4. 故事模式按 F5 即可呼出全功能菜单。"
        ],
        "nexusUrl": "https://www.dev-c.com/rdr2/scripthookrdr2/",
        "version": "1.0.1491.17"
      },
      {
        "id": "rdr2_rampage_trainer",
        "title": "Rampage Trainer",
        "author": "RampageDev",
        "category": "Trainer / Menu",
        "desc": "单机离线功能菜单，提供召唤马匹、变身、更换装扮、营地管理与传送地图等功能。",
        "dependencies": [
          "ScriptHookRDR2"
        ],
        "installPath": "Red Dead Redemption 2/",
        "isDirect": false,
        "installSteps": [
          "1. 确保已安装 ScriptHookRDR2；",
          "2. 下载压缩包解压出 Rampage.asi 和 RampageFiles 文件夹；",
          "3. 放入 RDR2 根目录；",
          "4. 在故事模式下按 F5 打开菜单。"
        ],
        "nexusUrl": "https://www.nexusmods.com/reddeadredemption2/mods/233",
        "version": "1.6.9",
        "downloads": "3.8M",
        "endorsements": "62.7K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "rdr2_lml",
        "title": "Lenny's Mod Loader RDR",
        "author": "LMS",
        "category": "Mod Manager",
        "desc": "RPF 模组加载工具，新增的服饰、贴图与音效类模组放入 lml/ 文件夹就能生效，不需要手动解包替换游戏原始文件。",
        "dependencies": [
          "ScriptHookRDR2"
        ],
        "installPath": "Red Dead Redemption 2/",
        "isDirect": false,
        "installSteps": [
          "1. 解压 ModLoader 文件夹内全部文件至 RDR2 根目录；",
          "2. 根目录会自动生成 lml/ 文件夹；",
          "3. 后续下载的服饰与材质 mod 放入 lml/ 文件夹。"
        ],
        "nexusUrl": "https://www.rdr2mods.com/downloads/rdr2/tools/76-lennys-mod-loader-rdr/",
        "version": "0.6.8470.31280"
      },
      {
        "id": "rdr2_whyems_dlc",
        "title": "WhyEm's  DLC",
        "author": "WhyEm",
        "category": "Clothing & Customization",
        "desc": "服饰拓展包，新增 2500 多件服装与配饰，包括皮衣、外套与腰带等。",
        "dependencies": [
          "ScriptHookRDR2",
          "Lenny's Mod Loader"
        ],
        "installPath": "Red Dead Redemption 2/lml/",
        "isDirect": false,
        "installSteps": [
          "1. 确认已正确安装 LML 模组加载器；",
          "2. 下载压缩包解压获取 WhyEm's DLC 文件夹；",
          "3. 放入 RDR2/lml/ 文件夹内；",
          "4. 前往捕兽人或裁缝铺购买新增的服饰。"
        ],
        "nexusUrl": "https://www.nexusmods.com/reddeadredemption2/mods/671",
        "version": "Final",
        "downloads": "1.7M",
        "endorsements": "29.4K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 1174180,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/red-dead-redemption-2-trainer/",
      "version": "v1.0-v1491.50+",
      "optionsCount": 12,
      "lastUpdated": "2024-03-20",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "无限马匹生命 (Infinite Horse Health)"
            },
            {
              "key": "Num 5",
              "action": "无限马匹耐力 (Infinite Horse Stamina)"
            },
            {
              "key": "Num 6",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 0",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 8",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "设置金钱 (Set Money)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Dead Eye"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "No Bounty"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.0.1491（未实测）",
    "radarSecretCode": "大表哥",
    "scenarioBundles": [],
    "pitfallNote": {
      "title": "老L避坑笔记 (荒野大镖客2 故事模式)",
      "tips": [
        "【进线上前】：R星对 RDO 线上模式同样严查。进线上战局前，把游戏根目录的 dinput8.dll 改名为 dinput8.dll.bak（停掉 ASI 加载器），其它改过的文件也要移走；没有人能担保不会被封号。",
        "【毛皮品质机制】：想拿到「完美 (Perfect)」品质的毛皮，关键是一击致命——同一只动物挨的枪越多，毛皮品质就越差。要瞄准头、肺等要害部位，并按动物体型换合适的武器（小型动物用弓箭/瓦明步枪，中大型动物用普通/连发步枪，巨型动物用狙击枪），用望远镜查看动物信息可以提前看到推荐武器。",
        "【作弊码会锁存档】：在官方设置里的作弊列表里激活一条作弊后，游戏会暂时禁止保存新进度。想继续边作弊边存档，可以改用 ScriptHookRDR2 配合 Rampage Trainer 这类离线修改器，它们走的是另一套机制，不会触发官方作弊系统那个「不让存档」的限制。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】荒野大镖客2 ASI 加载器开关\necho ========================================================\necho   【老L·单机避坑局】荒野大镖客2 ASI 加载器开关脚本\necho   把 dinput8.dll 改名为 dinput8.dll.bak 来停用，或改回来启用\necho ========================================================\necho.\nif not exist \"RDR2.exe\" (\n    echo [!] 当前目录下没有 RDR2.exe，脚本什么都没改。\n    echo     请把本脚本放到 Red Dead Redemption 2 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\n\nset \"MODE=\"\nif exist \"dinput8.dll\" set \"MODE=on\"\nif not defined MODE if exist \"dinput8.dll.bak\" set \"MODE=off\"\nif not defined MODE (\n    echo [i] 没有 dinput8.dll，也没有 dinput8.dll.bak：没装 ASI 加载器，脚本什么都没改。\n    echo.\n    pause\n    exit /b\n)\n\nset \"choice=\"\nif \"%MODE%\"==\"on\" echo [当前状态] 有 dinput8.dll：ASI 加载器会加载 ScriptHookRDR2 等插件，只能玩故事模式。\nif \"%MODE%\"==\"on\" set /p \"choice=把 dinput8.dll 改名为 dinput8.dll.bak、停用 ASI 加载器？输入 Y 确认: \"\nif \"%MODE%\"==\"off\" echo [当前状态] 只有 dinput8.dll.bak：ASI 加载器已停用。\nif \"%MODE%\"==\"off\" set /p \"choice=把 dinput8.dll.bak 改回 dinput8.dll、重新启用 ASI 加载器？输入 Y 确认: \"\n\nif /i not \"%choice%\"==\"Y\" (\n    echo [i] 没有输入 Y，脚本什么都没改。\n    echo.\n    pause\n    exit /b\n)\n\nif \"%MODE%\"==\"on\" ren \"dinput8.dll\" \"dinput8.dll.bak\"\nif \"%MODE%\"==\"off\" ren \"dinput8.dll.bak\" \"dinput8.dll\"\n\nif exist \"dinput8.dll\" (\n    echo [结果] 现在有 dinput8.dll：ASI 加载器会被加载，故事模式按 F5 试试菜单。\n) else (\n    echo [结果] 现在没有 dinput8.dll：ASI 加载器不会被加载。\n)\necho.\necho ========================================================\necho  [i] 这个脚本只改 dinput8.dll 这一个文件的名字。\necho      其它改过的文件它不管；进 RDO 线上模式前要自己全部移走，有封号风险。\necho      脚本不备份存档，改之前先手动备份。\necho ========================================================\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "A Bustling Frontier Benefits All Roles in Red Dead Online",
    "steamBuildId": "13773296",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2024-03-19（build 13773296），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 Script Hook RDR2 等加载器支持新版本；Red Dead Online 里别用 Mod。",
    "lastUpdated": "2026-10-08",
    "heatTier": "violet",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2024-03-19T10:12:09Z",
    "radarFramework": {
      "name": "Script Hook RDR2",
      "url": "https://www.dev-c.com/rdr2/scripthookrdr2/"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 Script Hook RDR2 等加载器支持新版本；Red Dead Online 里别用 Mod。",
      "en": "After updates, check that Script Hook RDR2 and other loaders support the new version. No mods in Red Dead Online."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833968530900662"
  },
  {
    "id": "monster-hunter-world",
    "rank": 12,
    "title": "Monster Hunter: World",
    "titles": {
      "en": "Monster Hunter: World",
      "zh-CN": "怪物猎人：世界",
      "zh-TW": "怪物猎人：世界",
      "ja": "Monster Hunter: World",
      "ko": "Monster Hunter: World",
      "ru": "Monster Hunter: World",
      "de": "Monster Hunter: World",
      "es": "Monster Hunter: World"
    },
    "aliases": [
      "怪物猎人",
      "怪猎世界",
      "怪猎",
      "mhw"
    ],
    "developer": "Capcom",
    "releaseYear": 2018,
    "genre": "Action RPG",
    "steamRating": "88% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "Insert 唤出 REFramework 覆盖菜单 / F10 调出调试控制台",
    "consoleEnableGuide": {
      "zh-CN": "【怪物猎人世界 模组安装指南】\n1. 下载并解压 Stracker's Loader 到游戏根目录（与 MonsterHunterWorld.exe 同目录），让 nativePC/ 里的替换文件重新生效；较新版本的 Stracker's Loader 还要求一起装它所需的 CRC fix（也就是 Performance Booster and Plugin Extender）插件，官方更新日志写明没装会导致怪物/任务相关的自制内容随机崩溃；\n2. 把想用的资源类模组（例如本站收录的商店售卖量扩充模组 Large Shop Assortment，会把几乎所有消耗品和连击素材加进道具商店）按说明解压进 nativePC/ 对应目录；\n3. SmartHunter 是一个独立运行的悬浮窗叠加程序，不是游戏内菜单：先正常启动游戏，再单独运行 SmartHunter.exe，它会实时显示受击伤害、DPS、目标部位血量等战斗信息；\n4. 本作用的是 MT Framework 引擎，并不支持 REFramework（那是给《生化危机2重制版》《怪物猎人崛起》《怪物猎人荒野》等 RE 引擎游戏用的工具），装错了也不会生效。",
      "en": "[Monster Hunter: World Modding Guide]\n1. Download and extract Stracker's Loader into the game's install folder (same folder as MonsterHunterWorld.exe) so files in nativePC/ load again; newer versions of Stracker's Loader also require its CRC fix plugin (Performance Booster and Plugin Extender) - the official changelog states that without it, monster/quest custom content can crash randomly.\n2. Extract any resource-type mods you want (for example, the Large Shop Assortment mod listed on this site, which adds nearly all consumables and combo materials to the item shop) into nativePC/ as instructed.\n3. SmartHunter is a standalone overlay program, not an in-game menu: launch the game normally first, then separately run SmartHunter.exe; it shows live combat info such as damage taken, DPS, and target part health.\n4. This game runs on the MT Framework engine and does not support REFramework (that tool is for RE Engine titles like Resident Evil 2 Remake, Monster Hunter Rise, and Monster Hunter Wilds) - installing it here simply won't do anything."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Monster Hunter: World\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num –",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Max Sharpness"
      },
      {
        "key": "Num 4",
        "action": "Infinite Item Pouch Items"
      },
      {
        "key": "Num 5",
        "action": "Infinite Slinger Ammo"
      },
      {
        "key": "Num 6",
        "action": "Mantles No Cooldown"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "mhw_strackers_loader",
        "title": "Stracker's Loader",
        "author": "Stracker",
        "category": "Core Framework (核心前置)",
        "desc": "怪物猎人世界：冰原运行 nativePC 外部模组、商店补全插件与透视覆层类 Mod 所需的前置加载库，包含 CRC 校验绕过修复。",
        "dependencies": [
          "None (Native DLL)"
        ],
        "installPath": "Monster Hunter World/ (游戏根目录)",
        "isDirect": false,
        "installSteps": [
          "1. 点击下载 StrackersLoader_v1.12.zip 压缩包；",
          "2. 打开 Monster Hunter World 游戏安装根目录；",
          "3. 将解压出的 dinput8.dll、dtdata.dll 等文件放入根目录；",
          "4. 启动游戏即可正常加载 nativePC 下的所有 Mod。"
        ],
        "nexusUrl": "https://www.nexusmods.com/monsterhunterworld/mods/1982",
        "version": "3.0.1",
        "downloads": "6.2M",
        "endorsements": "114.0K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mhw_all_items_shop",
        "title": "Large Shop Assortment for Consumables and Combo Mats (Iceborne)",
        "author": "MHVuze",
        "category": "Economy / Items",
        "desc": "将月辰与星辰基地的道具商店物资替换：所有 4 级装饰品（珠子）、古龙大宝玉、聚魔之地专属材料全部上架，统一标价 1 铜币。",
        "dependencies": [
          "Stracker's Loader"
        ],
        "installPath": "Monster Hunter World/nativePC/common/facility/",
        "isDirect": false,
        "installSteps": [
          "1. 确认已安装 Stracker's Loader 前置；",
          "2. 下载压缩包解压获取 nativePC 文件夹；",
          "3. 直接合并覆盖到游戏根目录下；",
          "4. 到道具屋阿姨处对话即可购买珠子与素材。"
        ],
        "nexusUrl": "https://www.nexusmods.com/monsterhunterworld/mods/1959",
        "version": "1.02",
        "downloads": "36.1K",
        "endorsements": "1.8K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "mhw_smart_hunter",
        "title": "SmartHunter",
        "author": "r00telement",
        "category": "UI / Overlay",
        "desc": "在屏幕上方悬浮显示怪物总血量、当前血量百分比、激怒倒计时、麻痹/睡眠积蓄值，以及队伍四人的输出 DPS 占比统计。",
        "dependencies": [
          "None (Stand-alone Memory Overlay)"
        ],
        "installPath": "Windows PC",
        "isDirect": false,
        "installSteps": [
          "1. 下载解压 SmartHunter 压缩包至任意文件夹；",
          "2. 启动怪猎世界并进入猎场；",
          "3. 双击运行 SmartHunter.exe，悬浮窗将自动对齐游戏画面显示。"
        ],
        "nexusUrl": "https://github.com/r00telement/SmartHunter"
      },
      {
        "id": "mhw_perf_booster",
        "title": "Performance Booster and Plugin Extender",
        "author": "AsteriskAmpersand and Moonbunnie",
        "category": "Performance (性能加速)",
        "desc": "移除游戏里大量未优化、与游戏功能无关的代码来提升性能，CPU 受限的电脑上效果更明显；也让一些更复杂的插件能正常运行。效果因电脑而异，本站没有测过具体帧数。",
        "dependencies": [
          "Stracker's Loader"
        ],
        "installPath": "Monster Hunter World/nativePC/plugins/",
        "isDirect": false,
        "installSteps": [
          "1. 下载压缩包解压出 .dll 插件；",
          "2. 放入 nativePC/plugins/ 目录；",
          "3. 启动游戏查看帧率变化（效果因电脑而异）。"
        ],
        "nexusUrl": "https://www.nexusmods.com/monsterhunterworld/mods/3473",
        "version": "1.3",
        "downloads": "3.2M",
        "endorsements": "78.7K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 582010,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/monster-hunter-world-iceborne-trainer-1709484154/",
      "version": "v20200109-v20231017+ Iceborne DLC",
      "optionsCount": 67,
      "lastUpdated": "2023-10-19",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": true,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num –",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 5",
              "action": "Infinite Slinger Ammo"
            },
            {
              "key": "Num 6",
              "action": "Mantles No Cooldown"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "Palico Gadgets No Cooldown"
            },
            {
              "key": "Ctrl+Num –",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+PageUp",
              "action": "Show Monster Health (Lock On)"
            },
            {
              "key": "Ctrl+F3",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Ctrl+F11",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+F11",
              "action": "Max Decoration Skill Level"
            },
            {
              "key": "Alt+F12",
              "action": "Easy Unlock Armor Set Skill"
            },
            {
              "key": "Alt+Num 6",
              "action": "无需换弹 (Gunlance: No Reload)"
            },
            {
              "key": "Alt+Num .",
              "action": "无需换弹 (All Bowguns: No Reload)"
            },
            {
              "key": "Alt+PageUp",
              "action": "All Bowguns: Ignore Range (Best Damage)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Item Pouch Items"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Item Quantity (Item Box)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无需装备升级材料 (No Equipment Upgrade Requirement)"
            },
            {
              "key": "Ctrl+F8",
              "action": "Infinite Resource Gathering"
            },
            {
              "key": "Alt+End",
              "action": "All Weapons: Max Frostcraft"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "修改研究点 (Edit Research Points)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Max Palico Level"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Max Tailraiders Level"
            },
            {
              "key": "Ctrl+F1",
              "action": "Research Point Multiplier"
            },
            {
              "key": "Ctrl+F2",
              "action": "Hunter Exp Multiplier"
            },
            {
              "key": "Ctrl+F6",
              "action": "Max Monster Research Level"
            },
            {
              "key": "Ctrl+F10",
              "action": "Master Exp Multiplier"
            },
            {
              "key": "Alt+F5",
              "action": "Max Guiding Lands Region Level"
            },
            {
              "key": "Alt+F6",
              "action": "Max Decoration Slots And Level"
            },
            {
              "key": "Alt+Num 5",
              "action": "Switch Axe: Amped State"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "Discover All Monsters On Map"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Max Sharpness"
            },
            {
              "key": "Num 8",
              "action": "One Hit Destroy Body Parts"
            },
            {
              "key": "Num 9",
              "action": "One Hit Wound (Easy Capture)"
            },
            {
              "key": "Num .",
              "action": "100% Critical Hit"
            },
            {
              "key": "Num +",
              "action": "Super Weapon Elemental Effects"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit Zenny"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Infinite Lucky Vouchers"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "No Equipment Forge Requirement"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "No Equipment Augmentation Requirement"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Max Palico Gadget Proficiency"
            },
            {
              "key": "Ctrl+Home",
              "action": "增益无限持续 (Infinite Buff Duration)"
            },
            {
              "key": "Ctrl+Insert",
              "action": "Edit Player’s Name"
            },
            {
              "key": "Ctrl+Delete",
              "action": "Edit Palico’s Name"
            },
            {
              "key": "Alt+Insert",
              "action": "Infinite Character Edit Vouchers"
            },
            {
              "key": "Alt+Delete",
              "action": "Infinite Palico Edit Vouchers"
            },
            {
              "key": "Ctrl+F4",
              "action": "Get All Rewards (Normal+Rare)"
            },
            {
              "key": "Ctrl+F5",
              "action": "10x Bonus/Expedition Rewards"
            },
            {
              "key": "Ctrl+F7",
              "action": "Infinite Mantles Duration"
            },
            {
              "key": "Ctrl+F9",
              "action": "Ignore Augmentation Slot (Master Rank)"
            },
            {
              "key": "Alt+F7",
              "action": "Change Hunter Rank"
            },
            {
              "key": "Alt+F8",
              "action": "Change Master Rank"
            },
            {
              "key": "Alt+F9",
              "action": "Infinite Investigations"
            },
            {
              "key": "Alt+F10",
              "action": "Edit Guiding Lands Lures"
            },
            {
              "key": "Alt+Num 1",
              "action": "Long Sword: Max Spirit Gauge"
            },
            {
              "key": "Alt+Num 2",
              "action": "Great Sword: Instant Charge"
            },
            {
              "key": "Alt+Num 3",
              "action": "Hammer: Quick Charge"
            },
            {
              "key": "Alt+Num 4",
              "action": "Charge Blade: Max Charge"
            },
            {
              "key": "Alt+Home",
              "action": "Switch Axe: Max Charge"
            },
            {
              "key": "Alt+Num 7",
              "action": "Gunlance: No Overheat"
            },
            {
              "key": "Alt+Num 8",
              "action": "Bow: Instant Charge"
            },
            {
              "key": "Alt+Num 9",
              "action": "Dual Blades: Max Demon Gauge"
            },
            {
              "key": "Alt+Num 0",
              "action": "Insect Glaive: Infinite Extract Duration"
            },
            {
              "key": "Alt+Num +",
              "action": "All Bowguns: No Deviation"
            },
            {
              "key": "Alt+Num –",
              "action": "快速射击 (Heavy Bowgun: Rapid Fire)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v15.11（未实测）",
    "radarSecretCode": "苍蓝星",
    "scenarioBundles": [],
    "pitfallNote": {
      "title": "老L避坑笔记 (怪物猎人世界 冰原版)",
      "tips": [
        "【联机防踢与尊重他人】：卡普空对单机和自建私人房间用 Mod 比较宽松，但没有人能担保不封号。加入路人公开救援时，务必关掉一击必杀和锁血之类的效果，用 SmartHunter 纯看数据就好，别影响其他真实玩家的体验。",
        "【黑屏/卡死排查】：装了 Stracker's Loader 相关模组后游戏打不开或卡黑屏，常见原因是游戏更新后 Stracker's Loader 还没适配，或者 nativePC 里留着和当前版本不兼容的旧模组文件；可以先删掉或改名游戏根目录下的 dinput8.dll（相当于关掉 Stracker's Loader），能正常进游戏就说明问题出在加载器或 nativePC 里的模组上，再逐个排查。",
        "【CPU 占用过高排查】：游戏自带一段反复做内存 CRC 校验的代码，频繁检查大块内存区域，对 CPU 占用影响明显；可以装 Performance Booster and Plugin Extender（需要先装好 Stracker's Loader 及其要求的 VC++ 运行库）去掉这段校验来降低 CPU 占用，作者说法是测试过连续运行 20 小时没问题，但这不是官方支持的改法，稳定性自己判断。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】怪猎世界 Mod 目录检查\necho ========================================================\necho   【老L·单机避坑局】怪物猎人世界 Mod 目录检查脚本\necho   检查 dinput8.dll 在不在；没有 nativePC 目录就新建一个\necho ========================================================\necho.\nif not exist \"MonsterHunterWorld.exe\" (\n    echo [!] 当前目录下没有 MonsterHunterWorld.exe，脚本什么都没改。\n    echo     请把本脚本放到 Monster Hunter World 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nif exist \"dinput8.dll\" (\n    echo [+] 找到 dinput8.dll：Stracker's Loader 用的就是这个文件名。只检查了文件在不在。\n) else (\n    echo [!] 没找到 dinput8.dll，依赖 Stracker's Loader 的 Mod 可能加载不了。\n)\nif not exist \"nativePC\" (\n    mkdir nativePC\n    echo [+] 已新建 nativePC 目录。\n) else (\n    echo [i] nativePC 目录已经有了，没有改动。\n)\necho [i] 脚本不备份存档，装 Mod 前先手动备份。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Monster Hunter: World has sold over 30 million copies worldwide!",
    "steamBuildId": "15539686",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2024-10-06（build 15539686），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后等 Stracker's Loader 出新版，再用依赖它的插件类 Mod。",
    "lastUpdated": "2026-10-12",
    "heatTier": "violet",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2024-10-06T23:59:03Z",
    "radarFramework": {
      "name": "Stracker's Loader",
      "url": "https://github.com/Strackeror/MHW-QuestLoader"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后等 Stracker's Loader 出新版，再用依赖它的插件类 Mod。",
      "en": "After a game update, wait for a new Stracker's Loader before using plugin mods that depend on it."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1839041357022880"
  },
  {
    "id": "sekiro",
    "rank": 13,
    "title": "Sekiro: Shadows Die Twice",
    "titles": {
      "en": "Sekiro: Shadows Die Twice",
      "zh-CN": "只狼：影逝二度",
      "zh-TW": "只狼：影逝二度",
      "ja": "Sekiro: Shadows Die Twice",
      "ko": "Sekiro: Shadows Die Twice",
      "ru": "Sekiro: Shadows Die Twice",
      "de": "Sekiro: Shadows Die Twice",
      "es": "Sekiro: Shadows Die Twice"
    },
    "aliases": [
      "只狼",
      "sekiro"
    ],
    "developer": "FromSoftware",
    "releaseYear": 2019,
    "genre": "Soulslike Action",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "ModEngine 挂钩引导 + 小键盘热键 / 慢动作防御弹刀辅助",
    "consoleEnableGuide": {
      "zh-CN": "【只狼 Mod Engine 安装说明】\n1. 安装 Mod Engine：把 dinput8.dll 和 modengine.ini 放进只狼游戏根目录（与 sekiro.exe 同目录）；\n2. 新建一个 mods 文件夹，把下载的角色、材质、招式类 Mod 放进去，再打开 modengine.ini 确认 modOverrideDirectory 指向这个目录（默认就是 \\mods）；\n3. 只狼没有 EAC 之类的反作弊，也没有联机模式，不存在因为用 Mod 被封号的问题；想卸载 Mod Engine，删掉或改名 dinput8.dll 就行；\n4. 如果想练弹反节奏，可以另外装一个独立运行的小工具 Sekiro FPS Unlock and More（不走 dinput8.dll，每次玩之前都要单独启动它来打内存补丁），里面带一个全局游戏速度调节功能，默认用 Ctrl+M 开关，可以把整体节奏放慢来辅助练习，但它不是针对某个招式专门做的，调太慢时某些过场动画或 NPC 互动可能会崩溃。",
      "en": "[Installing Mod Engine for Sekiro]\n1. Install Mod Engine: copy dinput8.dll and modengine.ini into the Sekiro install folder (same folder as sekiro.exe).\n2. Create a 'mods' folder and drop the cosmetic/texture/moveset mod files you downloaded into it, then open modengine.ini and confirm modOverrideDirectory points to it (it defaults to \\mods).\n3. Sekiro has no EAC-style anti-cheat and no online mode, so there's no ban risk from using mods. To uninstall Mod Engine, just delete or rename dinput8.dll.\n4. If you want a parry-timing practice aid, you can separately run Sekiro FPS Unlock and More (it doesn't go through dinput8.dll - you have to start it every session to reapply its memory patch). It has a global game-speed slider toggled with Ctrl+M by default, which slows the whole game down to help with practice; it isn't tuned for any specific attack, and setting it too low can crash certain cutscenes or NPC interactions."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Sekiro: Shadows Die Twice\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Invulnerable/Ignore Attacks"
      },
      {
        "key": "Num 3",
        "action": "Max Guard"
      },
      {
        "key": "Num 4",
        "action": "Immune All Negative Effects"
      },
      {
        "key": "Num 5",
        "action": "Infinite Buff Duration (增益无限持续)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Items (无限物品)"
      },
      {
        "key": "Num 7",
        "action": "Super Speed (超级速度)"
      },
      {
        "key": "Num 8",
        "action": "Super Jump (超级跳跃)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "17.0M",
      "totalMods": "2,021",
      "checkedAt": "2026-11-20",
      "nexusDomain": "sekiro"
    },
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "sekiro_mod_engine",
        "title": "ModEngine",
        "author": "Katalash",
        "category": "Core Framework (核心前置)",
        "desc": "用于加载外部材质、动作替换与参数修改类 Mod 的前置框架，通过拦截文件加载路径实现，不修改游戏原始文件。",
        "dependencies": [
          "None (Native DLL)"
        ],
        "installPath": "Sekiro/ (游戏根目录)",
        "isDirect": false,
        "installSteps": [
          "1. 点击下载 ModEngine 压缩包；",
          "2. 将 dinput8.dll 和 modengine.ini 解压至只狼游戏根目录 (sekiro.exe 同目录)；",
          "3. 在根目录新建 mods/ 文件夹；",
          "4. 后续所有 Mod 放入 mods/ 即可自动生效。"
        ],
        "nexusUrl": "https://github.com/katalash/ModEngine"
      },
      {
        "id": "sekiro_fps_unlock",
        "title": "Sekiro FPS Unlock and More",
        "author": "uberhalit",
        "category": "Performance / Graphics",
        "desc": "解除官方 60 帧的帧率限制，支持 144Hz/240Hz 高刷新率显示器，并支持 21:9 带鱼屏分辨率与无边框窗口模式。",
        "dependencies": [
          "None (Stand-alone Tool)"
        ],
        "installPath": "Windows PC",
        "isDirect": true,
        "installSteps": [
          "1. 下载解压获取 SekiroFpsUnlockAndMore.exe；",
          "2. 先启动只狼游戏，然后运行该工具；",
          "3. 勾选 'Unlock FPS' 并将上限滑块调整为 144 或 240。"
        ],
        "nexusUrl": "https://github.com/uberhalit/SekiroFpsUnlockAndMore",
        "version": "1.2.5.2",
        "downloadUrl": "https://github.com/uberhalit/SekiroFpsUnlockAndMore/releases/download/1.2.5.2/SekiroFpsUnlockAndMore_v1.2.5.2.exe",
        "downloadFilename": "SekiroFpsUnlockAndMore_v1.2.5.2.exe"
      },
      {
        "id": "sekiro_boss_rush",
        "title": "Boss Rush",
        "author": "thefifthmatt",
        "category": "Gameplay / Training",
        "desc": "在鬼佛处开启 Boss 与精英怪的独立连战挑战，无需重新跑图或触发剧情，可直接挑战剑圣苇名一心、义父与怨恨之鬼等首领。",
        "dependencies": [
          "Sekiro Mod Engine"
        ],
        "installPath": "Sekiro/mods/",
        "isDirect": false,
        "installSteps": [
          "1. 确认已安装 Mod Engine；",
          "2. 下载压缩包解压放入 Sekiro/mods/ 目录；",
          "3. 在鬼佛菜单选择 'Boss Rush' 即可挑选中意首领切磋。"
        ],
        "nexusUrl": "https://www.nexusmods.com/sekiro/mods/429",
        "version": "v0.2",
        "downloads": "97.1K",
        "endorsements": "3.4K",
        "checkedAt": "2026-11-20"
      },
      {
        "id": "sekiro_resurrection",
        "title": "Sekiro Resurrection",
        "author": "Ionian",
        "category": "Complete Overhaul (全面大修)",
        "desc": "战斗系统大修 Mod，重做了大部分 Boss 与杂兵的招式逻辑，为狼新增了新的招式与追击派生，并调整了打刀防反的手感。",
        "dependencies": [
          "Sekiro Mod Engine"
        ],
        "installPath": "Sekiro/mods/",
        "isDirect": false,
        "installSteps": [
          "1. 必须使用全新纯净存档游玩；",
          "2. 下载解压获取文件夹放入 Sekiro/mods/；",
          "3. 开启游戏体验完全重生的苇名国战国死斗。"
        ],
        "nexusUrl": "https://www.nexusmods.com/sekiro/mods/723",
        "version": "1.16.1",
        "downloads": "343.1K",
        "endorsements": "7.8K",
        "checkedAt": "2026-11-20"
      }
    ],
    "communityReviews": [],
    "steamAppId": 814380,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/sekiro-shadows-die-twice-trainer/",
      "version": "v1.02-v1.05+",
      "optionsCount": 24,
      "lastUpdated": "2020-10-29",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 0",
              "action": "One Hit Break/Easy Kill"
            },
            {
              "key": "Num .",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无限技能点 (Infinite Skill Points)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Resurrection No Cooldown"
            },
            {
              "key": "F3",
              "action": "最大生命倍率 (Max HP Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限金钱 (Infinite Money)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "No Money/Exp Loss Upon Death"
            },
            {
              "key": "F1",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "F2",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Num 8",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Invulnerable/Ignore Attacks"
            },
            {
              "key": "Num 3",
              "action": "Max Guard"
            },
            {
              "key": "Num 4",
              "action": "Immune All Negative Effects"
            },
            {
              "key": "Num 5",
              "action": "增益无限持续 (Infinite Buff Duration)"
            },
            {
              "key": "Num 9",
              "action": "慢动作 (Slow Motion)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Add 1 Attack Power"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Infinite Resurrections"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Auto Pickup Loots"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "F4",
              "action": "Guard Multiplier"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.06（未实测）",
    "radarSecretCode": "只狼",
    "scenarioBundles": [],
    "pitfallNote": {
      "title": "老L避坑笔记 (只狼：影逝二度 极客避坑指南)",
      "tips": [
        "【完全单机】：只狼没有 EAC 反作弊，也没有联机和入侵，不存在因为用 Mod 被封号的问题。修改器和 Mod Engine 都是第三方工具，用之前先备份存档。",
        "【龙咳机制】：角色因【复活】而反复死亡，会扩散【龙咳】，部分 NPC 会咳嗽生病，但龙咳只会卡住部分支线剧情、不会直接导致 NPC 死亡。拿到艾玛给的治疗御守后，带一滴【龙胤之露】在任意鬼佛那里选择龙咳超度，可以一次治好当前所有患龙咳的人。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】只狼 ModEngine 目录检查\necho ========================================================\necho   【老L·单机避坑局】只狼 ModEngine 目录检查脚本\necho   检查 dinput8.dll 在不在；没有 mods 目录就新建一个\necho ========================================================\necho.\nif not exist \"sekiro.exe\" (\n    echo [!] 当前目录下没有 sekiro.exe，脚本什么都没改。\n    echo     请把本脚本放到 Sekiro 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nif exist \"dinput8.dll\" (\n    echo [+] 找到 dinput8.dll：ModEngine 用的就是这个文件名。只检查了文件在不在。\n) else (\n    echo [!] 没找到 dinput8.dll，请把 ModEngine 解压到游戏根目录。\n)\nif not exist \"mods\" (\n    mkdir mods\n    echo [+] 已新建 mods 目录。\n) else (\n    echo [i] mods 目录已经有了，没有改动。\n)\necho [i] 脚本不备份存档，装 Mod 前先手动备份。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Steam Awards are here!",
    "steamBuildId": "5794815",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2020-11-20（build 5794815），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 Mod Engine 和所用 Mod 支持新版本再用。",
    "lastUpdated": "2026-10-09",
    "heatTier": "violet",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2020-11-20T01:00:31Z",
    "radarFramework": {
      "name": "Mod Engine",
      "url": "https://github.com/katalash/ModEngine"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 Mod Engine 和所用 Mod 支持新版本再用。",
      "en": "After an update, check that Mod Engine and your mods support the new version before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2551782186276932328"
  },
  {
    "id": "re4-remake",
    "rank": 14,
    "title": "Resident Evil 4 Remake",
    "titles": {
      "en": "Resident Evil 4 Remake",
      "zh-CN": "生化危机 4 重制版",
      "zh-TW": "生化危机 4 重制版",
      "ja": "Resident Evil 4 Remake",
      "ko": "Resident Evil 4 Remake",
      "ru": "Resident Evil 4 Remake",
      "de": "Resident Evil 4 Remake",
      "es": "Resident Evil 4 Remake"
    },
    "aliases": [
      "生化危机4",
      "生化4",
      "re4"
    ],
    "developer": "Capcom",
    "releaseYear": 2023,
    "genre": "Survival Horror",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "Insert 键呼出 REFramework 图形化 ImGui 菜单 / 自由运镜摄影",
    "consoleEnableGuide": {
      "zh-CN": "【生化危机4重制版 REFramework 使用指南】\n1. 下载 REFramework（praydog 制作，支持本作等多款 RE 引擎游戏）；\n2. 把压缩包里的 dinput8.dll 解压放进游戏根目录（与 re4.exe 同目录）；\n3. 启动游戏后随时按 Insert 键即可唤出 REFramework 的 ImGui 菜单（按键可以在菜单的 Configuration 里改）；\n4. REFramework 本身自带自由摄像机、FOV 滑条、场景时间缩放（慢动作）、隐藏 UI 等通用功能；至于解锁武器、改无限弹药这类具体效果，需要另外装社区做的 Lua 脚本或修改器，不是 REFramework 自带的。",
      "en": "[REFramework Guide for Resident Evil 4 Remake]\n1. Download REFramework (made by praydog, supports this game along with several other RE Engine titles).\n2. Extract dinput8.dll from the archive into the game's install folder (same folder as re4.exe).\n3. Once the game is running, press Insert at any time to open REFramework's ImGui menu (the key can be changed under its Configuration tab).\n4. REFramework itself ships with generic tools like a free camera, an FOV slider, scene timescale (slow motion), and a UI hider; specific effects such as unlocking weapons or giving infinite ammo need separate community-made Lua scripts or trainers - REFramework doesn't provide those on its own."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Resident Evil 4 Remake\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Edit Max Health (修改最大生命)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Armor (无限护甲)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Items (无限物品)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 7",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Knife Durability"
      }
    ],
    "nexusStats": {
      "totalDownloads": "49.5M",
      "totalMods": "5,899",
      "checkedAt": "2026-11-20",
      "nexusDomain": "residentevil42023"
    },
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "re4_reframework",
        "title": "REFramework",
        "author": "praydog",
        "category": "Core Framework (核心前置)",
        "desc": "卡普空 RE 引擎游戏的通用 Mod 框架，提供 ImGui 覆层控制面板、自由视角摄像机、第一人称视角切换与 FOV 调整功能。",
        "dependencies": [
          "None (Native DLL)"
        ],
        "installPath": "Resident Evil 4 Remake/ (游戏根目录)",
        "isDirect": true,
        "installSteps": [
          "1. 点击下载 REFramework_RE4.zip 压缩包；",
          "2. 打开游戏安装根目录 (包含 re4.exe 的目录)；",
          "3. 将压缩包内的 dinput8.dll 直接解压到该目录；",
          "4. 启动游戏，按键盘 Insert 键即可打开/隐藏图形控制台。"
        ],
        "nexusUrl": "https://github.com/praydog/REFramework",
        "version": "v1.5.8",
        "downloadUrl": "https://github.com/praydog/REFramework/releases/download/v1.5.8/RE4.zip",
        "downloadFilename": "RE4.zip"
      },
      {
        "id": "re4_fluffy_manager",
        "title": "Fluffy Manager 5000 (Fluffy Mod Manager)",
        "author": "FluffyQuack",
        "category": "Mod Manager",
        "desc": "生化危机系列的模组管理工具，用于安装、启用或禁用角色外观、艾达王特工服、发型与武器贴图替换类 Mod。",
        "dependencies": [
          "None (Stand-alone Tool)"
        ],
        "installPath": "Windows PC",
        "isDirect": false,
        "installSteps": [
          "1. 下载解压运行 Modmanager.exe；",
          "2. 在游戏列表选择 'Resident Evil 4 Remake'；",
          "3. 将下载的 .rar/.zip 角色外观模组拖入软件窗口；",
          "4. 点击滑块勾选即可启用对应 Mod。"
        ],
        "nexusUrl": "https://www.fluffyquack.com"
      }
    ],
    "communityReviews": [],
    "steamAppId": 2050650,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/resident-evil-4-trainer/",
      "version": "v1.0-v20260203+",
      "optionsCount": 36,
      "lastUpdated": "2026-02-04",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Num 4",
              "action": "无限护甲 (Infinite Armor)"
            },
            {
              "key": "Num 6",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Knife Durability"
            },
            {
              "key": "Num +",
              "action": "Easy Kills"
            },
            {
              "key": "PageUp",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "PageDown",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+Num 1",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Alt+Num 2",
              "action": "超级精准 (Super Accuracy)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Exclusive Upgrade Tickets"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Unlock All Extra Content Shop Items"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "简易制作 (Easy Crafting)"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Gold Tokens"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 4",
              "action": "Max Shooting Range Score"
            },
            {
              "key": "F5",
              "action": "最高分 (Mercenary Mode: Max Score)"
            },
            {
              "key": "F6",
              "action": "分数倍率 (Mercenary Mode: Score Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Num 0",
              "action": "Set Player Movement Speed"
            },
            {
              "key": "Num .",
              "action": "Set AI Movement Speed"
            },
            {
              "key": "Alt+Num 8",
              "action": "Freeze Play Time"
            },
            {
              "key": "Alt+Num 9",
              "action": "Adjust Play Time (+/- Minutes)"
            },
            {
              "key": "F1",
              "action": "冻结计时器 (Mercenary Mode: Freeze Timer)"
            },
            {
              "key": "F2",
              "action": "Mercenary Mode: Freeze Combo Timer"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "Edit Pesetas"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Pesetas Multiplier"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Spinels"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "修改CP (Edit CP)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Change FOV"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Silver Tokens"
            },
            {
              "key": "Alt+Num 7",
              "action": "Reset Save Count"
            },
            {
              "key": "F3",
              "action": "Mercenary Mode: Max Mayhem Gauge"
            },
            {
              "key": "F4",
              "action": "Mercenary Mode: Infinite Mayhem Duration"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "v1.0+（未实测）",
    "radarSecretCode": "生化4",
    "scenarioBundles": [],
    "pitfallNote": {
      "title": "老L避坑笔记 (生化危机4：重制版 专家避坑指南)",
      "tips": [
        "【专业难度 S+ 评价】：在专业难度下以 S+ 评价通关主线，会完成挑战「Leon \"S+\" Kennedy」，奖励 3000 CP 和配饰「猫耳」（Cat Ears）。S+ 的具体评分条件以游戏内挑战说明和结算画面为准。",
        "【瞄准时眩晕排查】：本作举枪瞄准时镜头会自动收窄视野（类似变相缩小 FOV），容易让部分玩家觉得晕；可以用 REFramework 的 FOV 滑条把平时的视场角调大一些，再配合社区做的 No aiming zoom 模组取消瞄准时镜头收窄的效果来缓解，具体调多大看个人舒适度，没有一个统一的最佳数值。"
      ]
    },
    "batScript": "@echo off\nchcp 65001 >nul\ntitle 【老L·单机避坑局】生化危机4重制版 REFramework 检查\necho ========================================================\necho   【老L·单机避坑局】生化危机4重制版 REFramework 检查脚本\necho   只检查 dinput8.dll 在不在，不改任何文件\necho ========================================================\necho.\nif not exist \"re4.exe\" (\n    echo [!] 当前目录下没有 re4.exe，脚本什么都没改。\n    echo     请把本脚本放到 Resident Evil 4 Remake 游戏安装根目录再运行。\n    echo.\n    pause\n    exit /b\n)\nif exist \"dinput8.dll\" (\n    echo [+] 找到 dinput8.dll：REFramework 用的就是这个文件名。只检查了文件在不在。\n    echo [i] 游戏内按 Insert 键试试 REFramework 菜单。\n) else (\n    echo [!] 没找到 dinput8.dll，请把 REFramework 解压到游戏根目录。\n)\necho [i] 脚本不备份存档，装 Mod 前先手动备份。\necho.\npause\n",
    "compatibilityStatus": "green",
    "radarStatusText": "🟢 近 14 天无更新",
    "latestSteamPatch": "Resident Evil Veronica Store Page now open!",
    "steamBuildId": "22377325",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarSummary": "Steam 公共分支最近一次更新在 2026-03-31（build 22377325），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 REFramework（可试 nightly 版）和所用 Mod 已适配再用。",
    "lastUpdated": "2026-10-10",
    "heatTier": "violet",
    "radarReason": "quiet",
    "steamBuildUpdatedAt": "2026-03-31T01:02:33Z",
    "radarFramework": {
      "name": "REFramework",
      "url": "https://github.com/praydog/REFramework"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 REFramework（可试 nightly 版）和所用 Mod 已适配再用。",
      "en": "After an update, check that REFramework (try a nightly build) and your mods work before playing."
    },
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721197786"
  },
  {
    "id": "mount-and-blade-2",
    "rank": 15,
    "title": "Mount & Blade II: Bannerlord",
    "titles": {
      "en": "Mount & Blade II: Bannerlord",
      "zh-CN": "骑马与砍杀 2：霸主",
      "zh-TW": "骑马与砍杀 2：霸主",
      "ja": "Mount & Blade II: Bannerlord",
      "ko": "Mount & Blade II: Bannerlord",
      "ru": "Mount & Blade II: Bannerlord",
      "de": "Mount & Blade II: Bannerlord",
      "es": "Mount & Blade II: Bannerlord"
    },
    "aliases": [
      "骑马与砍杀",
      "骑马与砍杀2",
      "骑砍",
      "骑砍2",
      "霸主",
      "bannerlord"
    ],
    "developer": "TaleWorlds",
    "releaseYear": 2020,
    "genre": "Medieval Strategy Action RPG",
    "steamRating": "88% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "Alt + ~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "按 Alt + ~ 打开控制台，输入 config.cheat_mode 1 并回车以启用作弊指令系统，启用后可继续输入 campaign.* 等作弊指令。",
      "en": "Press Alt + ~ to open the console, then type config.cheat_mode 1 and press Enter to enable the cheat command system. Once enabled, you can go on entering further cheat commands such as the campaign.* ones."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "激活作弊系统模式 (必先执行)",
          "en": "Enable Cheat Mode"
        },
        "command": "config.cheat_mode 1",
        "desc": "启用游戏内置作弊模式，解锁后续的作弊类战役指令。",
        "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
      },
      {
        "name": {
          "zh-CN": "增加 1,000,000 第纳尔金币",
          "en": "Add 1,000,000 Gold"
        },
        "command": "campaign.add_gold_to_hero 1000000",
        "desc": "给主角增加 1,000,000 第纳尔金币。",
        "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
      },
      {
        "name": {
          "zh-CN": "增加 1000 家族声望 (Renown)",
          "en": "Add 1,000 Renown"
        },
        "command": "campaign.add_renown_to_clan 1000",
        "desc": "为主角家族增加 1000 点声望，声望越高家族等级越高，可带兵规模上限也越大。",
        "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
      },
      {
        "name": {
          "zh-CN": "增加 2000 点王国政治影响力",
          "en": "Add 2,000 Influence"
        },
        "command": "campaign.add_influence 2000",
        "desc": "为主角增加 2000 点影响力，用于在王国议会发起或支持决议。",
        "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Mount & Blade II: Bannerlord\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Alt+Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Alt+Num 2",
        "action": "Infinite Horse Health (无限马匹生命)"
      },
      {
        "key": "Alt+Num 3",
        "action": "Infinite Shield Durability"
      },
      {
        "key": "Alt+Num 4",
        "action": "Infinite Party Health"
      },
      {
        "key": "Alt+Num 5",
        "action": "One Hit Kill (一击必杀)"
      },
      {
        "key": "Alt+Num 6",
        "action": "Ignore Melee Damage"
      },
      {
        "key": "Ctrl+Num 1",
        "action": "Edit Gold (修改金币)"
      },
      {
        "key": "Ctrl+Num 2",
        "action": "Edit Influence (修改影响力)"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 军费与家族统治力 (Gold, Renown & Influence)",
        "commands": [
          {
            "name": {
              "zh-CN": "激活作弊系统模式 (必先执行)",
              "en": "Enable Cheat Mode"
            },
            "code": "config.cheat_mode 1",
            "desc": "启用游戏内置作弊模式，解锁后续的作弊类战役指令。",
            "id": "mount-and-blade-2_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          },
          {
            "name": {
              "zh-CN": "增加 1,000,000 第纳尔金币",
              "en": "Add 1,000,000 Gold"
            },
            "code": "campaign.add_gold_to_hero 1000000",
            "desc": "给主角增加 1,000,000 第纳尔金币。",
            "id": "mount-and-blade-2_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          },
          {
            "name": {
              "zh-CN": "增加 1000 家族声望 (Renown)",
              "en": "Add 1,000 Renown"
            },
            "code": "campaign.add_renown_to_clan 1000",
            "desc": "为主角家族增加 1000 点声望，声望越高家族等级越高，可带兵规模上限也越大。",
            "id": "mount-and-blade-2_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          },
          {
            "name": {
              "zh-CN": "增加 2000 点王国政治影响力",
              "en": "Add 2,000 Influence"
            },
            "code": "campaign.add_influence 2000",
            "desc": "为主角增加 2000 点影响力，用于在王国议会发起或支持决议。",
            "id": "mount-and-blade-2_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          },
          {
            "name": {
              "zh-CN": "主角全部技能升至满级 (300)",
              "en": "Max All Skills 300"
            },
            "code": "campaign.set_all_skills_main_hero",
            "desc": "将主角的全部技能等级都提升到满级（300 级）。",
            "id": "mount-and-blade-2_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          }
        ]
      },
      {
        "category": "🛡️ 精锐兵种直接入队 (Elite Troops Spawner)",
        "commands": [
          {
            "name": {
              "zh-CN": "调集 50 名帝国精锐具装骑兵",
              "en": "Elite Cataphract x50"
            },
            "code": "campaign.give_troops imperial_elite_cataphract 50",
            "desc": "帝国重甲具装骑兵，适合正面冲锋的重骑兵单位。",
            "id": "mount-and-blade-2_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Bannerlord_NPC_names_and_IDs"
          },
          {
            "name": {
              "zh-CN": "调集 50 名巴旦尼亚菲奥娜冠军神射手",
              "en": "Fian Champion x50"
            },
            "code": "campaign.give_troops battanian_fian_champion 50",
            "desc": "巴旦尼亚的精英弓箭手兵种，适合远程输出。",
            "id": "mount-and-blade-2_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Bannerlord_NPC_names_and_IDs"
          },
          {
            "name": {
              "zh-CN": "调集 50 名库赛特可汗卫队 (Khan's Guard)",
              "en": "Khan's Guard x50"
            },
            "code": "campaign.give_troops khuzait_khans_guard 50",
            "desc": "库赛特可汗卫队精英骑兵，兼具骑射与近战能力。",
            "id": "mount-and-blade-2_cmd_8",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Bannerlord_NPC_names_and_IDs"
          },
          {
            "name": {
              "zh-CN": "调集 50 名瓦兰迪亚方旗重骑士",
              "en": "Banner Knight x50"
            },
            "code": "campaign.give_troops vlandian_banner_knight 50",
            "desc": "瓦兰迪亚旗手骑士，擅长骑枪冲锋。",
            "id": "mount-and-blade-2_cmd_9",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Bannerlord_NPC_names_and_IDs"
          },
          {
            "name": {
              "zh-CN": "瞬间治愈主力军团全部伤病员",
              "en": "Heal Main Party"
            },
            "code": "campaign.heal_main_party",
            "desc": "治愈主力部队的全部伤员。",
            "id": "mount-and-blade-2_cmd_10",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://mountandblade.fandom.com/wiki/Developer_Console_Mod/Console_Commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "harmony",
        "title": "Harmony",
        "author": "Aragas",
        "category": "核心基础库 (Core Engine)",
        "desc": "运行时方法补丁库，用于让所有模组使用同一版本的 Harmony 以减少冲突，并提供 Ctrl+Alt+H 调试界面。",
        "dependencies": [
          "None"
        ],
        "installPath": "Mount & Blade II Bannerlord\\Modules\\Bannerlord.Harmony\\",
        "installSteps": [
          "1. 将 Bannerlord.Harmony 放入 Modules 文件夹；",
          "2. 在启动器单人 Mods 列表中勾选并置于最顶层第一位。"
        ],
        "nexusUrl": "https://www.nexusmods.com/mountandblade2bannerlord/mods/2006",
        "version": "v2.4.2.225",
        "downloads": "6.6M",
        "endorsements": "36",
        "checkedAt": "2026-11-20",
        "isDirect": false
      },
      {
        "id": "mcm",
        "title": "Mod Configuration Menu (MCM)",
        "author": "Aragas",
        "category": "界面交互 (UI / MCM)",
        "desc": "游戏内统一的 Mod 设置菜单框架，支持 MCM 的其他模组可以在这里提供可调整的选项。",
        "dependencies": [
          "Harmony",
          "ButterLib",
          "UIExtenderEx"
        ],
        "installPath": "Mount & Blade II Bannerlord\\Modules\\Bannerlord.MCM\\",
        "installSteps": [
          "1. 放入 Modules 文件夹；",
          "2. 游戏中进入暂停菜单即可看到 Mod Options 选项。"
        ],
        "nexusUrl": "https://www.nexusmods.com/mountandblade2bannerlord/mods/612",
        "version": "v5.12.0",
        "downloads": "5.3M",
        "endorsements": "65.0K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 261550,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/261550/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/mount-blade-ii-bannerlord-trainer/",
      "version": "v1.0-v1.4.x+",
      "optionsCount": 33,
      "lastUpdated": "2026-08-10",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": true,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Alt+Num 2",
              "action": "无限马匹生命 (Infinite Horse Health)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Infinite Shield Durability"
            },
            {
              "key": "Alt+Num 4",
              "action": "Infinite Party Health"
            },
            {
              "key": "Alt+Num 5",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Alt+Num 6",
              "action": "Ignore Melee Damage"
            },
            {
              "key": "Ctrl+F1",
              "action": "无限技能经验 (Infinite Skill XP)"
            },
            {
              "key": "Ctrl+F2",
              "action": "技能经验倍率 (Skill XP Multiplier)"
            },
            {
              "key": "Alt+F2",
              "action": "Edit Focus Points"
            },
            {
              "key": "Ctrl+F7",
              "action": "Infinite Smithy Stamina"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改金币 (Edit Gold)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无限食物 (Infinite Food)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Trade/Exchange Items Don’t Decrease"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Max Carrying Capacity"
            },
            {
              "key": "Ctrl+F8",
              "action": "Infinite Smithy Materials"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "修改影响力 (Edit Influence)"
            },
            {
              "key": "Alt+F1",
              "action": "修改属性点 (Edit Attribute Points)"
            },
            {
              "key": "Ctrl+F10",
              "action": "Infinite Troops XP"
            },
            {
              "key": "Ctrl+F11",
              "action": "Troops XP Multiplier"
            },
            {
              "key": "Alt+F5",
              "action": "Max Character Relationship"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "移动速度 (Movement Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Slow AI Movement Speed"
            },
            {
              "key": "Ctrl+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Alt+F8",
              "action": "One Day Settlements Construction"
            },
            {
              "key": "Alt+F9",
              "action": "Can Recruit Prisoners At Anytime"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "士气满值 (Max Morale)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Barter Offer Always Accepted"
            },
            {
              "key": "Ctrl+F5",
              "action": "Infinite Renown"
            },
            {
              "key": "Ctrl+F6",
              "action": "Renown Multiplier"
            },
            {
              "key": "Ctrl+F9",
              "action": "Unlock All Smithy Parts"
            },
            {
              "key": "Alt+F6",
              "action": "Persuasion/Conversation Always Succeed"
            },
            {
              "key": "Alt+F7",
              "action": "Instant Siege Construction"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-07",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26566465",
    "steamBuildUpdatedAt": "2026-11-11T15:29:46Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Harmony (Bannerlord.Harmony)",
      "url": "https://github.com/BUTR/Bannerlord.Harmony"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 Mod 已支持新版本再启用；联机模式带 BattlEye，别用 Mod/修改器。",
      "en": "After an update, enable mods only once they support the new version. Multiplayer uses BattlEye: no mods or trainers."
    },
    "radarSummary": "风灵月影修改器最后更新于 2026-08-10，早于 Steam 当前版本（2026-11-11，build 26566465），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "更新后先确认 Mod 已支持新版本再启用；联机模式带 BattlEye，别用 Mod/修改器。",
    "latestSteamPatch": "WS Modding Competition - Vote Now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852995799"
  },
  {
    "id": "stardew-valley",
    "rank": 16,
    "title": "Stardew Valley",
    "titles": {
      "en": "Stardew Valley",
      "zh-CN": "星露谷物语",
      "zh-TW": "星露谷物语",
      "ja": "Stardew Valley",
      "ko": "Stardew Valley",
      "ru": "Stardew Valley",
      "de": "Stardew Valley",
      "es": "Stardew Valley"
    },
    "aliases": [
      "星露谷",
      "星露谷物语"
    ],
    "developer": "ConcernedApe",
    "releaseYear": 2016,
    "genre": "Farming Sim RPG",
    "steamRating": "98% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "SMAPI 命令行终端 / 动物命名法",
    "consoleEnableGuide": {
      "zh-CN": "本作没有原生控制台，有两种方式实现类似效果：①（仅 PC 和手机版）创建角色、给孩子或动物起名时，把名字设为方括号括起来的物品 ID，例如 [645][499][(O)163]；之后每当有 NPC 在对话里提到这个名字，就会得到对应的物品（这个例子是铱金洒水器 Iridium Sprinkler、上古种子 Ancient Seeds 和传说之鱼 Legend），同时聊天框会弹出一条调侃的话。②安装 SMAPI 后，游戏会多出一个独立的命令行窗口，可以在里面输入 SMAPI 控制台指令。",
      "en": "This game has no native console, but there are two ways to get a similar effect: 1) PC and mobile only: when naming your character, a child or a farm animal, use item IDs in brackets, e.g. [645][499][(O)163]. Whenever an NPC mentions that name, you receive the matching items (here an Iridium Sprinkler, Ancient Seeds and a Legend), and a joking message appears in the chat box. 2) After installing SMAPI, the game opens a separate command-line window where you can type SMAPI console commands."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Stardew Valley\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Watering Can Usage"
      },
      {
        "key": "Num 5",
        "action": "100% Drop Rate (100% 掉落率)"
      },
      {
        "key": "Num 6",
        "action": "100% Critical Chance (100% 暴击率)"
      },
      {
        "key": "Num 7",
        "action": "Set Movement Speed (设置移动速度)"
      },
      {
        "key": "Num 8",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [
      {
        "category": "💰 SMAPI 控制台调试指令 (SMAPI Commands)",
        "commands": [
          {
            "name": {
              "zh-CN": "将农场资金设为 500,000",
              "en": "Set Money to 500,000"
            },
            "code": "player_setmoney 500000",
            "desc": "将当前持有的金钱数值直接设为 500,000。",
            "id": "stardew-valley_cmd_5",
            "syntax_type": "unity_dev",
            "framework_required": "SMAPI",
            "source": "https://stardewvalleywiki.com/Modding:Console_commands"
          },
          {
            "name": {
              "zh-CN": "强制重置时间为清晨 6 点",
              "en": "Reset Time to 6AM"
            },
            "code": "world_settime 0600",
            "desc": "采矿超时直接重置，避免凌晨 2 点昏厥扣钱",
            "id": "stardew-valley_cmd_6",
            "syntax_type": "unity_dev",
            "framework_required": "SMAPI",
            "source": "https://stardewvalleywiki.com/Modding:Console_commands"
          },
          {
            "name": {
              "zh-CN": "强制天气为降雨天",
              "en": "Force Rain Weather"
            },
            "code": "rain",
            "desc": "免浇水灌溉，钓取下雨天限定稀有鱼种",
            "id": "stardew-valley_cmd_7",
            "syntax_type": "unity_dev",
            "framework_required": "SMAPI",
            "source": "https://stardewvalleywiki.com/Modding:Console_commands"
          },
          {
            "name": {
              "zh-CN": "瞬间传送至沙漠骷髅洞穴 100 层",
              "en": "Warp to Skull Cave 100"
            },
            "code": "world_setminelevel 220",
            "desc": "骷髅洞穴楼层从矿井第121层开始计算（骷髅洞穴第1层=矿井第121层），故骷髅洞穴第100层对应 world_setminelevel 220；原指令 'debug warp SkullCave 100' 并非真实的 SMAPI 指令，warp/debug warp 实际是按坐标传送到指定地图的指令。",
            "id": "stardew-valley_cmd_8",
            "syntax_type": "unity_dev",
            "framework_required": "SMAPI",
            "source": "https://stardewvalleywiki.com/Modding:Console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "smapi",
        "title": "SMAPI - Stardew Modding API",
        "author": "Pathoschild",
        "category": "核心前置 (Core Engine)",
        "desc": "星露谷物语的模组加载器，提供控制台终端和模组管理功能。",
        "dependencies": [
          "None"
        ],
        "installPath": "Stardew Valley\\",
        "installSteps": [
          "1. 下载解压运行 install on Windows.bat，按 1 安装；",
          "2. 将 Steam 启动选项配置为指向 StardewModdingAPI.exe。"
        ],
        "nexusUrl": "https://www.nexusmods.com/stardewvalley/mods/2400",
        "version": "4.5.2",
        "downloads": "30.6M",
        "endorsements": "390.8K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/Pathoschild/SMAPI/releases/download/4.5.2/SMAPI-4.5.2-installer.zip",
        "downloadFilename": "SMAPI-4.5.2-installer.zip",
        "isDirect": true
      },
      {
        "id": "cjb-item-spawner",
        "title": "CJB Item Spawner",
        "author": "CJBok and Pathoschild",
        "category": "游戏内修改器 (Trainer Mod)",
        "desc": "游戏中按 I 键打开物品菜单，可以按分类浏览并生成作物、种子、宝石、家具与武器等道具，并可指定物品品质。",
        "dependencies": [
          "SMAPI"
        ],
        "installPath": "Stardew Valley\\Mods\\CJBItemSpawner\\",
        "installSteps": [
          "1. 将 CJBItemSpawner 文件夹放入 Mods 目录；",
          "2. 游戏中按 I 键随时唤出刷物菜单。"
        ],
        "nexusUrl": "https://www.nexusmods.com/stardewvalley/mods/93",
        "version": "2.5.6",
        "downloads": "7.9M",
        "endorsements": "189.3K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 413150,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/stardew-valley-trainer/",
      "version": "v1.6.3+",
      "optionsCount": 33,
      "lastUpdated": "2024-04-07",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+Num 4",
              "action": "Infinite Skill Exp"
            },
            {
              "key": "Alt+Num 5",
              "action": "Skill Exp Multiplier"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Watering Can Usage"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Edit Qi Coins"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Qi Gems"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Mouse Hover Item Amount"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Mouse Hover Item Quality"
            },
            {
              "key": "Alt+Num 2",
              "action": "Auto Water Crops"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 6",
              "action": "Max NPC Friendship"
            },
            {
              "key": "Alt+Num 7",
              "action": "NPC Friendship Multiplier"
            },
            {
              "key": "Shift+F1",
              "action": "友好度满值 (Pet: Max Friendship)"
            },
            {
              "key": "Shift+F2",
              "action": "友好度满值 (Farm Animals: Max Friendship)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "时间流逝速度 (Time Pass Speed)"
            },
            {
              "key": "Alt+Num 1",
              "action": "No Clip Mode"
            },
            {
              "key": "Alt+Num 3",
              "action": "One Day Grow Crops"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Num 6",
              "action": "100% 暴击率 (100% Critical Chance)"
            },
            {
              "key": "Num 9",
              "action": "One Hit Cut Trees"
            },
            {
              "key": "Num –",
              "action": "Knockback Multiplier"
            },
            {
              "key": "Shift+F3",
              "action": "Farm Animals: Max Fullness"
            },
            {
              "key": "Shift+F4",
              "action": "幸福度满值 (Farm Animals: Max Happiness)"
            },
            {
              "key": "Shift+F5",
              "action": "Fishing: Instant Bite"
            },
            {
              "key": "Shift+F6",
              "action": "瞬间上钩 (Fishing: Instant Catch)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-01",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "16826371",
    "steamBuildUpdatedAt": "2024-12-22T00:19:35Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "SMAPI",
      "url": "https://smapi.io/"
    },
    "radarAdvice": {
      "zh-CN": "更新后先把 SMAPI 和 Mod 更新到最新版，再到 smapi.io 兼容列表核对。",
      "en": "After an update, update SMAPI and your mods, then check the compatibility list on smapi.io."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2024-12-22（build 16826371），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先把 SMAPI 和 Mod 更新到最新版，再到 smapi.io 兼容列表核对。",
    "latestSteamPatch": "Stardew Valley Merchandise Spotlight",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110433709"
  },
  {
    "id": "terraria",
    "rank": 17,
    "title": "Terraria",
    "titles": {
      "en": "Terraria",
      "zh-CN": "泰拉瑞亚",
      "zh-TW": "泰拉瑞亚",
      "ja": "Terraria",
      "ko": "Terraria",
      "ru": "Terraria",
      "de": "Terraria",
      "es": "Terraria"
    },
    "aliases": [
      "泰拉瑞亚"
    ],
    "developer": "Re-Logic",
    "releaseYear": 2011,
    "genre": "2D Sandbox Survival",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Terraria》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Terraria does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Terraria\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Mana (无限法力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Breath (无限呼吸)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Fly Duration"
      },
      {
        "key": "Num 6",
        "action": "Ghost Mode"
      },
      {
        "key": "Num 7",
        "action": "Infinite Items (无限物品)"
      },
      {
        "key": "Num 8",
        "action": "Max Light/Brightness"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 105600,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/terraria-trainer/",
      "version": "v1.4-v1.4.5.x+",
      "optionsCount": 12,
      "lastUpdated": "2026-09-16",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限法力 (Infinite Mana)"
            },
            {
              "key": "Num 4",
              "action": "无限呼吸 (Infinite Breath)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 7",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Num 9",
              "action": "解锁全部制作配方 (Unlock All Crafting Recipes)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 5",
              "action": "Infinite Fly Duration"
            },
            {
              "key": "Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Num +",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "Ghost Mode"
            },
            {
              "key": "Num 8",
              "action": "Max Light/Brightness"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-29",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27049944",
    "steamBuildUpdatedAt": "2026-12-01T15:50:01Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "tModLoader",
      "url": "https://github.com/tModLoader/tModLoader"
    },
    "radarAdvice": {
      "zh-CN": "Mod 在独立的 tModLoader 里运行；本体更新后等 tModLoader 和 Mod 跟进即可。",
      "en": "Mods run in the separate tModLoader app; after a Terraria update, wait for tModLoader and mods to catch up."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 27049944）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "Mod 在独立的 tModLoader 里运行；本体更新后等 tModLoader 和 Mod 跟进即可。",
    "latestSteamPatch": "Terraria State of the Game - November 2026",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852986815"
  },
  {
    "id": "hogwarts-legacy",
    "rank": 18,
    "title": "Hogwarts Legacy",
    "titles": {
      "en": "Hogwarts Legacy",
      "zh-CN": "霍格沃茨之遗",
      "zh-TW": "霍格沃茨之遗",
      "ja": "Hogwarts Legacy",
      "ko": "Hogwarts Legacy",
      "ru": "Hogwarts Legacy",
      "de": "Hogwarts Legacy",
      "es": "Hogwarts Legacy"
    },
    "aliases": [
      "霍格沃茨",
      "霍格沃茨之遗"
    ],
    "developer": "Avalanche Software",
    "releaseYear": 2023,
    "genre": "Open World Wizard RPG",
    "steamRating": "91% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Hogwarts Legacy》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Hogwarts Legacy does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Hogwarts Legacy\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Edit Max Health (修改最大生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ancient Magic Energy"
      },
      {
        "key": "Num 4",
        "action": "Max Combo (最大连击)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Item Usage (物品无限使用)"
      },
      {
        "key": "Num 6",
        "action": "Spells Instant Cooldown (法术瞬间冷却)"
      },
      {
        "key": "Num 7",
        "action": "Set Player Speed (设置玩家速度)"
      },
      {
        "key": "Num 8",
        "action": "Set Movement Speed (设置移动速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 990080,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/hogwarts-legacy-trainers/",
      "version": "v1.0-v1614419+",
      "optionsCount": 33,
      "lastUpdated": "2025-12-16",
      "platforms": [
        "Steam",
        "Epic Games Store",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Num 3",
              "action": "Infinite Ancient Magic Energy"
            },
            {
              "key": "Num 6",
              "action": "法术瞬间冷却 (Spells Instant Cooldown)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "物品无限使用 (Infinite Item Usage)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Shop Items Cost 0 Money"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Gain Money When Buying Items"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Alt+Num 3",
              "action": "物品不减少 (Items Won’t Decrease)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Alt+Num 0",
              "action": "修改天赋点 (Edit Talent Points)"
            },
            {
              "key": "Alt+Num +",
              "action": "传送到标记点 (Teleport To Waypoint)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Num 8",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 8",
              "action": "Unlock All Fast Travel Locations"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "最大连击 (Max Combo)"
            },
            {
              "key": "Num –",
              "action": "Life Leech (%)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Loots Multiplier"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Max Extraordinary Gear Drop Rate"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Max Legendary Gear Drop Rate"
            },
            {
              "key": "Alt+Num 1",
              "action": "Infinite Broom Boost"
            },
            {
              "key": "Alt+Num 2",
              "action": "Infinite Potion Effect Duration"
            },
            {
              "key": "Alt+Num 4",
              "action": "Instant Grow Plants"
            },
            {
              "key": "Alt+Num 5",
              "action": "Instant Brew Potions"
            },
            {
              "key": "Alt+Num 6",
              "action": "No Brew Potion Requirements"
            },
            {
              "key": "Alt+Num 7",
              "action": "Ignore Conjuration Requirements"
            },
            {
              "key": "Alt+Num 9",
              "action": "Edit Max Gear Slot Count"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-06",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26707981",
    "steamBuildUpdatedAt": "2026-12-01T16:02:05Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "官方 Mod 在游戏内通过 CurseForge 管理，更新后到游戏内 Mod 页检查更新。",
      "en": "Official mods are managed in-game via CurseForge; after an update, check the in-game mods menu for updates."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 26707981）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "官方 Mod 在游戏内通过 CurseForge 管理，更新后到游戏内 Mod 页检查更新。",
    "latestSteamPatch": "Hogwarts Legacy PC Patch – December 1st, 2026",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460853004059"
  },
  {
    "id": "subnautica",
    "rank": 19,
    "title": "Subnautica",
    "titles": {
      "en": "Subnautica",
      "zh-CN": "深海迷航",
      "zh-TW": "深海迷航",
      "ja": "Subnautica",
      "ko": "Subnautica",
      "ru": "Subnautica",
      "de": "Subnautica",
      "es": "Subnautica"
    },
    "aliases": [
      "深海迷航"
    ],
    "developer": "Unknown Worlds",
    "releaseYear": 2018,
    "genre": "Underwater Survival",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "Shift + Enter 或 ~ 键",
    "consoleEnableGuide": {
      "zh-CN": "游戏内同时按住 Shift 和 Enter，或者按 `（数字 1 左边的反引号/波浪号键）即可打开控制台输入框，输入指令后回车执行，按 ↑ 键可以翻看之前输入过的指令。",
      "en": "In-game, hold Shift and Enter together, or press ` (the key to the left of the 1 key), to open the console input box. Type a command and press Enter to run it; press the Up arrow key to scroll through previously entered commands."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "免疫伤害模式 (Nodamage)",
          "en": "No Damage"
        },
        "command": "nodamage",
        "desc": "开启后可免疫环境伤害、碰撞和生物攻击，但饥饿、口渴与缺氧仍会正常影响角色；每次重新读档都需要重新输入。",
        "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
      },
      {
        "name": {
          "zh-CN": "无限深潜氧气",
          "en": "Infinite Oxygen"
        },
        "command": "oxygen",
        "desc": "开启后潜水不再消耗氧气；但如果氧气已经耗尽，开启也无法避免溺水死亡。",
        "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
      },
      {
        "name": {
          "zh-CN": "工作台零材料制造 (No Cost)",
          "en": "Free Crafting"
        },
        "command": "nocost",
        "desc": "制造舱所有装备、潜艇部件无材料直接打印",
        "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
      },
      {
        "name": {
          "zh-CN": "快速建造 (Fast Build)",
          "en": "Fast Building"
        },
        "command": "fastbuild",
        "desc": "使用建造枪建造舱体和房间时几乎瞬间完成，建议搭配 nocost 命令使用。",
        "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Subnautica\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Invincible (无敌)"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Food (无限食物)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Water (无限水)"
      },
      {
        "key": "Num 6",
        "action": "Zero Radiation (零辐射)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Power (无限电力)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Battery Power"
      }
    ],
    "nexusStats": {
      "totalDownloads": "41.5M",
      "totalMods": "2,302",
      "checkedAt": "2026-11-20",
      "nexusDomain": "subnautica"
    },
    "consoleCategories": [
      {
        "category": "👑 免疫伤害与自由建造 (No Damage & Building)",
        "commands": [
          {
            "name": {
              "zh-CN": "免疫伤害模式 (Nodamage)",
              "en": "No Damage"
            },
            "code": "nodamage",
            "desc": "开启后可免疫环境伤害、碰撞和生物攻击，但饥饿、口渴与缺氧仍会正常影响角色；每次重新读档都需要重新输入。",
            "id": "subnautica_cmd_1",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "无限深潜氧气",
              "en": "Infinite Oxygen"
            },
            "code": "oxygen",
            "desc": "开启后潜水不再消耗氧气；但如果氧气已经耗尽，开启也无法避免溺水死亡。",
            "id": "subnautica_cmd_2",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "工作台零材料制造 (No Cost)",
              "en": "Free Crafting"
            },
            "code": "nocost",
            "desc": "制造舱所有装备、潜艇部件无材料直接打印",
            "id": "subnautica_cmd_3",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "快速建造 (Fast Build)",
              "en": "Fast Building"
            },
            "code": "fastbuild",
            "desc": "使用建造枪建造舱体和房间时几乎瞬间完成，建议搭配 nocost 命令使用。",
            "id": "subnautica_cmd_4",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "解锁全部蓝图 (unlock all)",
              "en": "Unlock All Blueprints"
            },
            "code": "unlock all",
            "desc": "解锁游戏中的全部蓝图。",
            "id": "subnautica_cmd_5",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          }
        ]
      },
      {
        "category": "💰 深海稀有核心材料 (Rare Deep Sea Minerals)",
        "commands": [
          {
            "name": {
              "zh-CN": "获取 100 块钛金属 (Titanium)",
              "en": "Titanium x100"
            },
            "code": "item titanium 100",
            "desc": "基地建造基石核心金属",
            "id": "subnautica_cmd_6",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "获取 50 块铜矿石 (Copper)",
              "en": "Copper x50"
            },
            "code": "item copper 50",
            "desc": "制造铜线、芯片与电池的关键原材料",
            "id": "subnautica_cmd_7",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "获取 20 颗深海蓝晶石 (Kyanite)",
              "en": "Kyanite x20"
            },
            "code": "item kyanite 20",
            "desc": "熔岩区特有矿石，用于升级海虾号 (Prawn Suit) 的深度模块。",
            "id": "subnautica_cmd_8",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "获取 30 颗钻石 (Diamond)",
              "en": "Diamond x30"
            },
            "code": "item diamond 30",
            "desc": "强化切割枪与激光焊枪必须素材",
            "id": "subnautica_cmd_9",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "获取 10 块离子能量电池 (Ion Power Cell)",
              "en": "Ion Power Cell x10"
            },
            "code": "item precursorionpowercell 10",
            "desc": "用法与普通能量电池相同，电量是普通能量电池的 5 倍，充满电所需时间也是 5 倍。",
            "id": "subnautica_cmd_10",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          }
        ]
      },
      {
        "category": "🚢 大型载具深潜器瞬间召唤 (Submarine Spawners)",
        "commands": [
          {
            "name": {
              "zh-CN": "直接生成海蛾号轻型潜艇 (Seamoth)",
              "en": "Spawn Seamoth"
            },
            "code": "spawn seamoth",
            "desc": "在面前海域直接生成一艘满状态小型海蛾号",
            "id": "subnautica_cmd_11",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Console_Commands_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "生成海虾号采矿机甲 (Prawn Suit)",
              "en": "Spawn Exosuit"
            },
            "code": "spawn exosuit",
            "desc": "直接空投一台附带双拳动力装甲深潜采矿机甲",
            "id": "subnautica_cmd_12",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          },
          {
            "name": {
              "zh-CN": "生成独眼巨人号核动力深潜母舰 (Cyclops)",
              "en": "Spawn Cyclops"
            },
            "code": "spawn cyclops",
            "desc": "在开阔深水区直接召唤百米级大型潜艇母舰",
            "id": "subnautica_cmd_13",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://subnautica.fandom.com/wiki/Spawn_IDs_(Subnautica)"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "bepinex-subnautica",
        "title": "Tobey's BepInEx Pack for Subnautica",
        "author": "toebeann",
        "category": "核心前置 (Core Engine)",
        "desc": "BepInEx 模组框架的 Subnautica 预配置版，用于加载其他 Mod 插件，支持 Windows、macOS 与 Linux。",
        "dependencies": [
          "None"
        ],
        "installPath": "Subnautica\\BepInEx\\",
        "installSteps": [
          "1. 将压缩包解压直接放入 Subnautica 根目录；",
          "2. 之后把其他 .dll 模组文件放入 BepInEx\\plugins 文件夹。"
        ],
        "nexusUrl": "https://www.nexusmods.com/subnautica/mods/1108",
        "version": "5.4.23-pack.3.1.1",
        "downloads": "1.8M",
        "endorsements": "17.9K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/toebeann/BepInEx.Subnautica/releases/latest",
        "downloadFilename": "latest",
        "isDirect": true
      },
      {
        "id": "subnautica-map",
        "title": "Map",
        "author": "newman55",
        "category": "便民界面 (UI / Navigation)",
        "desc": "在 PDA 的 Beacon Manager 标签页加入地图，显示海底地形、当前坐标与信标标记点。",
        "dependencies": [
          "BepInEx"
        ],
        "installPath": "Subnautica\\BepInEx\\plugins\\SubnauticaMap\\",
        "installSteps": [
          "1. 将 SubnauticaMap 文件夹放入 BepInEx\\plugins；",
          "2. 游戏中按 M 键打开地图。"
        ],
        "nexusUrl": "https://www.nexusmods.com/subnautica/mods/12",
        "version": "1.5.12",
        "downloads": "1.3M",
        "endorsements": "30.6K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 264710,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/subnautica-trainer/",
      "version": "v1.0-v20210512+",
      "optionsCount": 15,
      "lastUpdated": "2021-05-12",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 3",
              "action": "无限氧气 (Infinite Oxygen)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限食物 (Infinite Food)"
            },
            {
              "key": "Num 5",
              "action": "无限水 (Infinite Water)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "瞬间制作 (Instant Crafting)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无视建造需求 (Ignore Building Requirements)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "瞬间建造 (Instant Building)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游泳速度 (Set Swim Speed)"
            },
            {
              "key": "Num 0",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌 (Invincible)"
            },
            {
              "key": "Num 6",
              "action": "零辐射 (Zero Radiation)"
            },
            {
              "key": "Num 7",
              "action": "无限电力 (Infinite Power)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Battery Power"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "解锁全部蓝图 (Unlock All Blueprints)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-19",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "20241558",
    "steamBuildUpdatedAt": "2025-10-03T21:32:59Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "BepInEx + Nautilus",
      "url": "https://github.com/SubnauticaModding/Nautilus"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 BepInEx 包和 Nautilus 已支持新版本再用 Mod。",
      "en": "After an update, make sure the BepInEx pack and Nautilus support the new version before using mods."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-10-03（build 20241558），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 BepInEx 包和 Nautilus 已支持新版本再用 Mod。",
    "latestSteamPatch": "Subnautica Free Weekend & Series Sale",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1828894815555876"
  },
  {
    "id": "dark-souls-3",
    "rank": 20,
    "title": "Dark Souls III",
    "titles": {
      "en": "Dark Souls III",
      "zh-CN": "黑暗之魂 3",
      "zh-TW": "黑暗之魂 3",
      "ja": "Dark Souls III",
      "ko": "Dark Souls III",
      "ru": "Dark Souls III",
      "de": "Dark Souls III",
      "es": "Dark Souls III"
    },
    "aliases": [
      "黑魂3",
      "黑暗之魂3"
    ],
    "developer": "FromSoftware",
    "releaseYear": 2016,
    "genre": "Action RPG Soulslike",
    "steamRating": "94% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dark Souls III》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dark Souls III does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dark Souls III\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite FP (无限专注值 (FP))"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Items Won’t Decrease (物品不减少)"
      },
      {
        "key": "Num 5",
        "action": "Zero Weight (零重量)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Equipment Durability (无限装备耐久)"
      },
      {
        "key": "Num 7",
        "action": "100% Drop Rate (100% 掉落率)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Souls (无限魂)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 374320,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dark-souls-iii-trainers/",
      "version": "v1.03-v1.15.2+",
      "optionsCount": 28,
      "lastUpdated": "2023-01-15",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限专注值 (FP) (Infinite FP)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 6",
              "action": "无限装备耐久 (Infinite Equipment Durability)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Alt+Num 1",
              "action": "No Poisoning"
            },
            {
              "key": "Alt+Num 2",
              "action": "No Bleeding"
            },
            {
              "key": "Alt+Num 5",
              "action": "敌人无法移动 (Enemies Cannot Move)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Num 5",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Num 8",
              "action": "无限魂 (Infinite Souls)"
            },
            {
              "key": "Num 9",
              "action": "增加魂 (Add Souls)"
            },
            {
              "key": "PageDown",
              "action": "Souls Won’t Drop Upon Death"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 0",
              "action": "Reset Level"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num .",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Num +",
              "action": "传送 (Teleport)"
            },
            {
              "key": "Num –",
              "action": "撤销传送 (Undo Teleportation)"
            },
            {
              "key": "PageUp",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Never Frosted"
            },
            {
              "key": "Alt+Num 4",
              "action": "Never Cursed"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "增加 5 生命力 (Add 5 Vigor)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Add 5 Attunement"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "增加 5 耐力 (Add 5 Endurance)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "增加 5 活力 (Add 5 Vitality)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "增加 5 力量 (Add 5 Strength)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "增加 5 敏捷 (Add 5 Dexterity)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "增加 5 智力 (Add 5 Intelligence)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "增加 5 信仰 (Add 5 Faith)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "增加 5 幸运 (Add 5 Luck)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-05",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10167187",
    "steamBuildUpdatedAt": "2023-01-12T09:00:58Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Mod Engine 2",
      "url": "https://github.com/soulsmods/ModEngine2"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 Mod Engine 2 和所用 Mod 支持新版本再用。",
      "en": "After an update, check that Mod Engine 2 and your mods support the new version before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2023-01-12（build 10167187），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 Mod Engine 2 和所用 Mod 支持新版本再用。",
    "latestSteamPatch": "ELDEN RING NIGHTREIGN - Official Pre-Order Trailer",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1791580425958667"
  },
  {
    "id": "valheim",
    "rank": 21,
    "title": "Valheim",
    "titles": {
      "en": "Valheim",
      "zh-CN": "英灵神殿",
      "zh-TW": "英灵神殿",
      "ja": "Valheim",
      "ko": "Valheim",
      "ru": "Valheim",
      "de": "Valheim",
      "es": "Valheim"
    },
    "aliases": [
      "英灵神殿"
    ],
    "developer": "Iron Gate",
    "releaseYear": 2021,
    "genre": "Nordic Survival Crafting",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "F5 键",
    "consoleEnableGuide": {
      "zh-CN": "Steam 库中右键 Valheim -> 属性 -> 通用 -> 启动选项中输入 -console。进游戏按 F5 唤出控制台窗口，输入 devcommands 并回车即可启用作弊指令（再次输入 devcommands 可以关闭）。",
      "en": "In Steam, right-click Valheim -> Properties -> General -> Launch Options, and enter -console. In-game, press F5 to open the console window, then type devcommands and press Enter to enable cheat commands (type devcommands again to turn them off)."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "激活开发者作弊权限 (必先输入)",
          "en": "Enable Dev Commands"
        },
        "command": "devcommands",
        "desc": "激活控制台的开发者/作弊指令权限，后续的作弊与刷物指令需要先执行这个。",
        "source": "https://valheim.fandom.com/wiki/Developer_console"
      },
      {
        "name": {
          "zh-CN": "开启全面创造模式 (Debug Mode)",
          "en": "Debug Mode"
        },
        "command": "debugmode",
        "desc": "开启调试模式后：Z 键切换飞行，K 键消灭附近的敌人（驯服生物除外），B 键建造不消耗材料且不需要工作台。",
        "source": "https://valheim.fandom.com/wiki/Developer_console"
      },
      {
        "name": {
          "zh-CN": "幽灵隐身模式 (Ghost Mode)",
          "en": "Ghost Mode"
        },
        "command": "ghost",
        "desc": "怪物直接无视玩家存在",
        "source": "https://valheim.fandom.com/wiki/Developer_console"
      },
      {
        "name": {
          "zh-CN": "点亮整张世界大陆与海洋全地图",
          "en": "Explore Full Map"
        },
        "command": "exploremap",
        "desc": "揭开整张世界地图的未探索迷雾。",
        "source": "https://valheim.fandom.com/wiki/Developer_console"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Valheim\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Eitr"
      },
      {
        "key": "Num 5",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 6",
        "action": "Edit Max Carrying Weight (修改最大负重)"
      },
      {
        "key": "Num 7",
        "action": "Set Player Speed (设置玩家速度)"
      },
      {
        "key": "Num 8",
        "action": "Set Jump Height (设置跳跃高度)"
      }
    ],
    "nexusStats": {
      "totalDownloads": "29.4M",
      "totalMods": "3,526",
      "checkedAt": "2026-11-20",
      "nexusDomain": "valheim"
    },
    "consoleCategories": [
      {
        "category": "👑 开发者指令与创造模式 (Dev Commands & God Mode)",
        "commands": [
          {
            "name": {
              "zh-CN": "激活开发者作弊权限 (必先输入)",
              "en": "Enable Dev Commands"
            },
            "code": "devcommands",
            "desc": "激活控制台的开发者/作弊指令权限，后续的作弊与刷物指令需要先执行这个。",
            "id": "valheim_cmd_1",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Developer_console"
          },
          {
            "name": {
              "zh-CN": "开启全面创造模式 (Debug Mode)",
              "en": "Debug Mode"
            },
            "code": "debugmode",
            "desc": "开启调试模式后：Z 键切换飞行，K 键消灭附近的敌人（驯服生物除外），B 键建造不消耗材料且不需要工作台。",
            "id": "valheim_cmd_2",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Developer_console"
          },
          {
            "name": {
              "zh-CN": "上帝模式 (god)",
              "en": "God Mode"
            },
            "code": "god",
            "desc": "开启后即使受到超过剩余生命的伤害，生命值也会保持在 1，不会死亡；再次输入可关闭。",
            "id": "valheim_cmd_3",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Developer_console"
          },
          {
            "name": {
              "zh-CN": "幽灵隐身模式 (Ghost Mode)",
              "en": "Ghost Mode"
            },
            "code": "ghost",
            "desc": "怪物直接无视玩家存在",
            "id": "valheim_cmd_4",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Developer_console"
          },
          {
            "name": {
              "zh-CN": "点亮整张世界大陆与海洋全地图",
              "en": "Explore Full Map"
            },
            "code": "exploremap",
            "desc": "揭开整张世界地图的未探索迷雾。",
            "id": "valheim_cmd_5",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Developer_console"
          },
          {
            "name": {
              "zh-CN": "奔跑技能拉满 100 级",
              "en": "Max Running Skill"
            },
            "code": "raiseskill Run 100",
            "desc": "大幅提升角色奔跑技能等级，移动速度随之提升。",
            "id": "valheim_cmd_6",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Skills"
          }
        ]
      },
      {
        "category": "💰 核心金属与高级木料 (Rare Metals & Woods)",
        "commands": [
          {
            "name": {
              "zh-CN": "刷出 50 块黑金属锭 (Black Metal)",
              "en": "Black Metal x50"
            },
            "code": "spawn BlackMetal 50",
            "desc": "平原时代锻造武器所需的核心金属。",
            "id": "valheim_cmd_7",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "刷出 50 块铁锭 (Iron Ingot)",
              "en": "Iron x50"
            },
            "code": "spawn Iron 50",
            "desc": "沼泽时代核心建筑材料与铁甲装备",
            "id": "valheim_cmd_8",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "刷出 50 块银锭 (Silver Ingot)",
              "en": "Silver x50"
            },
            "code": "spawn Silver 50",
            "desc": "雪山时代银剑与狼皮防寒护甲",
            "id": "valheim_cmd_9",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "刷出 100 根优质细木 (Fine Wood)",
              "en": "Fine Wood x100"
            },
            "code": "spawn FineWood 100",
            "desc": "打造维京长船、高级家具与传送门所需的木材。",
            "id": "valheim_cmd_10",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "刷出 100 根圆木芯木 (Core Wood)",
              "en": "Core Wood x100"
            },
            "code": "spawn RoundLog 100",
            "desc": "修建巨型维京长屋大梁支柱",
            "id": "valheim_cmd_11",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          }
        ]
      },
      {
        "category": "⚔️ 满级武器与护甲 (Top Tier Gear)",
        "commands": [
          {
            "name": {
              "zh-CN": "满级尸鬼之牙弓 (Draugr Fang Lv4)",
              "en": "Draugr Fang Bow"
            },
            "code": "spawn BowDraugrFang 1 4",
            "desc": "带有持续中毒伤害效果的弓。",
            "id": "valheim_cmd_12",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "满级黑金剑 (Blackmetal Sword Lv4)",
              "en": "Blackmetal Sword"
            },
            "code": "spawn SwordBlackmetal 1 4",
            "desc": "黑金属打造的单手剑，近战武器。",
            "id": "valheim_cmd_13",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "满级狼皮抗寒胸甲 (Wolf Armor Lv4)",
              "en": "Wolf Armor Chest"
            },
            "code": "spawn ArmorWolfChest 1 4",
            "desc": "常驻抗寒免受极寒冻伤，雪山自由探索",
            "id": "valheim_cmd_14",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          },
          {
            "name": {
              "zh-CN": "满级铁锤 (Iron Sledge Lv4)",
              "en": "Iron Sledge"
            },
            "code": "spawn SledgeIron 1 4",
            "desc": "范围 AOE 重击群伤锤击",
            "id": "valheim_cmd_15",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://valheim.fandom.com/wiki/Item_IDs"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "bepinex-valheim",
        "title": "BepInExPack_Valheim",
        "author": "Azumatt",
        "category": "核心前置 (Core Engine)",
        "desc": "预配置好的 BepInEx 模组框架，是安装其他 Valheim 模组的前置。",
        "dependencies": [
          "None"
        ],
        "installPath": "Valheim\\BepInEx\\",
        "installSteps": [
          "1. 解压放入 Valheim 根目录；",
          "2. 之后把其他模组放进 BepInEx\\plugins 文件夹。"
        ],
        "nexusUrl": "https://www.nexusmods.com/valheim/mods/3605",
        "version": "5.4.2360",
        "downloads": "91.2K",
        "endorsements": "717",
        "checkedAt": "2026-11-20",
        "isDirect": false
      },
      {
        "id": "valheim-plus",
        "title": "Valheim Plus (by Grantapher)",
        "author": "VeronicaWera",
        "category": "体验大修 (Overhaul)",
        "desc": "游戏体验优化类模组，提供箱子自动取料、专属装备栏、可调节负重上限和建筑无支柱限制等功能，各项功能都可以通过配置文件单独开关。",
        "dependencies": [
          "BepInExPack Valheim"
        ],
        "installPath": "Valheim\\BepInEx\\plugins\\ValheimPlus\\",
        "installSteps": [
          "1. 放入 BepInEx\\plugins 目录；",
          "2. 可通过 BepInEx\\config\\valheim_plus.cfg 自由开关各项参数。"
        ],
        "nexusUrl": "https://www.nexusmods.com/valheim/mods/2323",
        "version": "10.4.0.0",
        "downloads": "270.9K",
        "endorsements": "2.7K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 892970,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/892970/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/valheim-trainer/",
      "version": "v1.0.x+",
      "optionsCount": 21,
      "lastUpdated": "2026-09-23",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 5",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num .",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Infinite Tools & Equipments Durability"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Fast Skill Level Up"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "修改最大负重 (Edit Max Carrying Weight)"
            },
            {
              "key": "Num 9",
              "action": "No Crafting Req. & Unlock All Blueprints"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Infinite Food Effect Duration"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "Edit Comfort Level"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Num 8",
              "action": "设置跳跃高度 (Set Jump Height)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "时间流逝速度 (Time Pass Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Eitr"
            },
            {
              "key": "Num 0",
              "action": "One Hit Destroy Objects"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Infinite Rested Effect Duration"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "No Death Penalty"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-04",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27032906",
    "steamBuildUpdatedAt": "2026-11-30T14:52:09Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "BepInExPack Valheim",
      "url": "https://github.com/BepInEx/BepInEx"
    },
    "radarAdvice": {
      "zh-CN": "官方不提供 Mod 支持；更新后先更新 BepInExPack，服务器和客户端 Mod 版本保持一致。",
      "en": "No official mod support. After updates, update BepInExPack first and keep server and client mods on matching versions."
    },
    "radarSummary": "Steam 在 2026-11-30 推送了新版本（build 27032906）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "官方不提供 Mod 支持；更新后先更新 BepInExPack，服务器和客户端 Mod 版本保持一致。",
    "latestSteamPatch": "Hotfix 1.0.32",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852999237"
  },
  {
    "id": "re-village",
    "rank": 22,
    "title": "Resident Evil Village",
    "titles": {
      "en": "Resident Evil Village",
      "zh-CN": "生化危机 8：村庄",
      "zh-TW": "生化危机 8：村庄",
      "ja": "Resident Evil Village",
      "ko": "Resident Evil Village",
      "ru": "Resident Evil Village",
      "de": "Resident Evil Village",
      "es": "Resident Evil Village"
    },
    "aliases": [
      "生化危机8",
      "生化8",
      "村庄"
    ],
    "developer": "Capcom",
    "releaseYear": 2021,
    "genre": "Survival Horror",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Resident Evil Village》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Resident Evil Village does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Resident Evil Village\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hit (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 4",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 5",
        "action": "Rapid Fire (快速射击)"
      },
      {
        "key": "Num 6",
        "action": "No Recoil (无后坐力)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Items & Resources"
      },
      {
        "key": "Num 8",
        "action": "Ignore Crafting Requirements (无视制作需求)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1196590,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/resident-evil-village-trainer/",
      "version": "v1.0-v20260203+",
      "optionsCount": 23,
      "lastUpdated": "2026-02-04",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hit)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 4",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 6",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 7",
              "action": "Infinite Items & Resources"
            },
            {
              "key": "Num 8",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Num +",
              "action": "Highlight Items & Interactables"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Unlock All Extra Content Shop Items"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "最高分 (The Mercenaries: Max Score)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "分数倍率 (Score Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Total Play Time -1 Hour"
            },
            {
              "key": "Alt+Num 3",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无限时间 (The Mercenaries: Infinite Time)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Alt+Num 2",
              "action": "Fill Cooking Recipe Without Ingredients"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "修改CP (Edit CP)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "The Mercenaries: Spawn Goal Instantly"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-28",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "22373341",
    "steamBuildUpdatedAt": "2026-03-31T01:03:35Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "REFramework",
      "url": "https://github.com/praydog/REFramework"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 REFramework（可试 nightly 版）和所用 Mod 已适配再用。",
      "en": "After an update, check that REFramework (try a nightly build) and your mods work before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-03-31（build 22373341），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 REFramework（可试 nightly 版）和所用 Mod 已适配再用。",
    "latestSteamPatch": "Resident Evil Veronica Store Page now open!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721197803"
  },
  {
    "id": "dying-light",
    "rank": 23,
    "title": "Dying Light",
    "titles": {
      "en": "Dying Light",
      "zh-CN": "消逝的光芒",
      "zh-TW": "消逝的光芒",
      "ja": "Dying Light",
      "ko": "Dying Light",
      "ru": "Dying Light",
      "de": "Dying Light",
      "es": "Dying Light"
    },
    "aliases": [
      "消逝的光芒"
    ],
    "developer": "Techland",
    "releaseYear": 2015,
    "genre": "Zombie Action Parkour",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dying Light》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dying Light does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dying Light\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Weapon Durability (无限武器耐久)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Medkit"
      },
      {
        "key": "Num 5",
        "action": "Infinite Cash (无限现金)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Item (无限物品)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Survivor XP"
      },
      {
        "key": "Num 8",
        "action": "Infinite Agility XP"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 239140,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/239140/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dying-light-enhanced-edition-trainer/",
      "version": "v1.10-v1.49+",
      "optionsCount": 29,
      "lastUpdated": "2022-09-02",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限武器耐久 (Infinite Weapon Durability)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Alt+Num 1",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Infinite Lockpick Durability"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Slowdown Enemies"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "敌人无法移动 (Enemies Cannot Move)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Grappling Hook No Cooldown"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "无需换弹 (No Reload)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "无限现金 (Infinite Cash)"
            },
            {
              "key": "Num 6",
              "action": "无限物品 (Infinite Item)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Infinite Lockpick"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 7",
              "action": "Infinite Survivor XP"
            },
            {
              "key": "Num 8",
              "action": "Infinite Agility XP"
            },
            {
              "key": "Num 9",
              "action": "Infinite Power XP"
            },
            {
              "key": "Insert",
              "action": "传送到标记点 (Teleport To Waypoint)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Infinite Legend XP"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "PageUp",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "PageDown",
              "action": "超级跳跃 (Super Jump)"
            },
            {
              "key": "Num .",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Num +",
              "action": "传送 (Teleport)"
            },
            {
              "key": "Num –",
              "action": "撤销传送 (Undo Teleportation)"
            },
            {
              "key": "Alt+Num 2",
              "action": "冻结挑战计时器 (Freeze Challenge Timer)"
            },
            {
              "key": "Alt+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Medkit"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Infinite Throwable"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Undetectable by Special Zombies"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "无限电量 (Infinite Battery)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-03",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "24076292",
    "steamBuildUpdatedAt": "2026-07-07T12:09:25Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-07-07（build 24076292），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Anniversary Ask Me Anything – trip through the history of Dying Light!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567568668"
  },
  {
    "id": "dying-light-2",
    "rank": 24,
    "title": "Dying Light 2 Stay Human",
    "titles": {
      "en": "Dying Light 2 Stay Human",
      "zh-CN": "消逝的光芒 2",
      "zh-TW": "消逝的光芒 2",
      "ja": "Dying Light 2 Stay Human",
      "ko": "Dying Light 2 Stay Human",
      "ru": "Dying Light 2 Stay Human",
      "de": "Dying Light 2 Stay Human",
      "es": "Dying Light 2 Stay Human"
    },
    "aliases": [
      "消逝的光芒2",
      "消光2"
    ],
    "developer": "Techland",
    "releaseYear": 2022,
    "genre": "Action RPG Parkour",
    "steamRating": "79% Mostly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dying Light 2 Stay Human》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dying Light 2 Stay Human does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dying Light 2 Stay Human\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Immunity"
      },
      {
        "key": "Num 4",
        "action": "Infinite Weapon Durability (无限武器耐久)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Crafting Materials (无限制作材料)"
      },
      {
        "key": "Num 6",
        "action": "Ignore Crafting Requirements (无视制作需求)"
      },
      {
        "key": "Num 7",
        "action": "Ignore Blueprint Upgrade Requirements"
      },
      {
        "key": "Num 8",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 534380,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/534380/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dying-light-2-stay-human-trainer-1675224644/",
      "version": "v1.0-v1.3x+",
      "optionsCount": 33,
      "lastUpdated": "2026-10-22",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "无限武器耐久 (Infinite Weapon Durability)"
            },
            {
              "key": "Num 9",
              "action": "Super Stamina Damage"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+Num 1",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Alt+Num 2",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Alt+Num 3",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Alt+Num 8",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "无限制作材料 (Infinite Crafting Materials)"
            },
            {
              "key": "Num 6",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Num 7",
              "action": "Ignore Blueprint Upgrade Requirements"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "无限经验 (Infinite XP)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "经验倍率 (XP Multiplier)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Edit Bounty Agent’s XP"
            },
            {
              "key": "Ctrl+Num –",
              "action": "传送到标记点 (Teleport to Waypoint)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 5",
              "action": "冻结挑战计时器 (Freeze Challenge Timer)"
            },
            {
              "key": "Alt+Num 6",
              "action": "Set Sprint Speed"
            },
            {
              "key": "Alt+Num 7",
              "action": "设置跳跃高度 (Set Jump Height)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "传送 (Teleport)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Immunity"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Edit Watcher Tokens"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Harper’s Tokens"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Hunter’s Tokens"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Mutation Samples"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-27",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26889205",
    "steamBuildUpdatedAt": "2026-11-25T13:00:57Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认所用 Mod 已适配新版本再启用。",
      "en": "After an update, enable mods only once they are confirmed to work with the new version."
    },
    "radarSummary": "Steam 在 2026-11-25 推送了新版本（build 26889205）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后先确认所用 Mod 已适配新版本再启用。",
    "latestSteamPatch": "Sounds of Dying Light – Audio Devblog",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567568844"
  },
  {
    "id": "fallout-new-vegas",
    "rank": 25,
    "title": "Fallout: New Vegas",
    "titles": {
      "en": "Fallout: New Vegas",
      "zh-CN": "辐射：新维加斯",
      "zh-TW": "辐射：新维加斯",
      "ja": "Fallout: New Vegas",
      "ko": "Fallout: New Vegas",
      "ru": "Fallout: New Vegas",
      "de": "Fallout: New Vegas",
      "es": "Fallout: New Vegas"
    },
    "aliases": [
      "新维加斯",
      "辐射新维加斯"
    ],
    "developer": "Obsidian Entertainment",
    "releaseYear": 2010,
    "genre": "Post-Apocalyptic RPG",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "游戏内随时按 ~ 打开控制台，输入指令后回车即可生效。",
      "en": "In-game, press ~ at any time to open the console; type a command and press Enter to run it."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "上帝模式 (TGM)",
          "en": "God Mode"
        },
        "command": "tgm",
        "desc": "开启/关闭上帝模式：生命值无限、弹药无限且无需装弹、可携带无限重量物品",
        "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
      },
      {
        "name": {
          "zh-CN": "穿墙自由漫游 (TCL)",
          "en": "No Clip"
        },
        "command": "tcl",
        "desc": "穿透堵门巨石与封闭建筑",
        "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
      },
      {
        "name": {
          "zh-CN": "点亮全莫哈韦大地图地标 (TMM 1)",
          "en": "Show All Map Markers"
        },
        "command": "tmm 1",
        "desc": "解锁新维加斯大道、胡佛大坝等全部地标",
        "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
      },
      {
        "name": {
          "zh-CN": "增加 100,000 瓶盖",
          "en": "Add 100,000 Caps"
        },
        "command": "player.additem 0000000f 100000",
        "desc": "新维加斯赌场与军火贩子任意采购",
        "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Fallout: New Vegas\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [
      {
        "category": "👑 上帝模式与全图视野 (God Mode & Utilities)",
        "commands": [
          {
            "name": {
              "zh-CN": "上帝模式 (TGM)",
              "en": "God Mode"
            },
            "code": "tgm",
            "desc": "开启/关闭上帝模式：生命值无限、弹药无限且无需装弹、可携带无限重量物品",
            "id": "fallout-new-vegas_cmd_1",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
          },
          {
            "name": {
              "zh-CN": "穿墙自由漫游 (TCL)",
              "en": "No Clip"
            },
            "code": "tcl",
            "desc": "开启/关闭穿墙模式（无碰撞），可自由穿过地形和物体，常用于卡住时脱身",
            "id": "fallout-new-vegas_cmd_2",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
          },
          {
            "name": {
              "zh-CN": "点亮全莫哈韦大地图地标 (TMM 1)",
              "en": "Show All Map Markers"
            },
            "code": "tmm 1",
            "desc": "显示/隐藏地图上的所有地点标记（只是让标记在地图上可见，并不代表解锁快速旅行权限）",
            "id": "fallout-new-vegas_cmd_3",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
          }
        ]
      },
      {
        "category": "💰 瓶盖与核心补给 (Caps & Medical)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 100,000 瓶盖",
              "en": "Add 100,000 Caps"
            },
            "code": "player.additem 0000000f 100000",
            "desc": "新维加斯赌场与军火贩子任意采购",
            "id": "fallout-new-vegas_cmd_4",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Fallout:_New_Vegas_console_commands"
          },
          {
            "name": {
              "zh-CN": "获取 100 支治疗针 (Stimpak)",
              "en": "Add 100 Stimpaks"
            },
            "code": "player.additem 00015169 100",
            "desc": "瞬间回复满血消除肢体伤残",
            "id": "fallout-new-vegas_cmd_5",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Stimpak_(Fallout:_New_Vegas)"
          },
          {
            "name": {
              "zh-CN": "获取 500 根撬锁发卡",
              "en": "Add 500 Bobby Pins"
            },
            "code": "player.additem 0000000a 500",
            "desc": "用于撬开锁住的容器与房门。",
            "id": "fallout-new-vegas_cmd_6",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Bobby_pin_(Fallout:_New_Vegas)"
          }
        ]
      },
      {
        "category": "⚔️ 传奇废土武装 (Iconic Weapons & Armor)",
        "commands": [
          {
            "name": {
              "zh-CN": "反器材狙击步枪 (Anti-Materiel Rifle)",
              "en": "Anti-Materiel Rifle"
            },
            "code": "player.additem 0008f21c 1",
            "desc": "发射 .50 口径穿甲弹的高伤害狙击步枪。",
            "id": "fallout-new-vegas_cmd_7",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Anti-materiel_rifle"
          },
          {
            "name": {
              "zh-CN": "游骑兵红木左轮 (Ranger Sequoia)",
              "en": "Ranger Sequoia"
            },
            "code": "player.additem 00129a44 1",
            "desc": "NCR 资深游骑兵专属雕花传奇转轮手枪",
            "id": "fallout-new-vegas_cmd_8",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Ranger_Sequoia"
          },
          {
            "name": {
              "zh-CN": "全美步枪 (All-American)",
              "en": "All-American"
            },
            "code": "player.additem 00106feb 1",
            "desc": "34 号避难所迷彩特种步枪，射速高精度极佳",
            "id": "fallout-new-vegas_cmd_9",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/All-American"
          },
          {
            "name": {
              "zh-CN": "NCR 资深游骑兵战斗装甲",
              "en": "NCR Ranger Combat Armor"
            },
            "code": "player.additem 00129254 1",
            "desc": "封面同款黑色防尘大衣与防弹胸甲",
            "id": "fallout-new-vegas_cmd_10",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/NCR_Ranger_combat_armor"
          },
          {
            "name": {
              "zh-CN": "NCR游骑兵头盔",
              "en": "Ranger Helmet"
            },
            "code": "player.additem 00145ec5 1",
            "desc": "获得配套NCR游骑兵战斗装甲的头盔（源页未提及红外/夜视功能）",
            "id": "fallout-new-vegas_cmd_11",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/NCR_Ranger_combat_armor"
          },
          {
            "name": {
              "zh-CN": "残存者动力装甲 (Remnants Power Armor)",
              "en": "Remnants Power Armor"
            },
            "code": "player.additem 00133166 1",
            "desc": "英克雷残党专属动力装甲，护甲等级（DT）为 28，并提供 +1 力量和 +15 抗辐射加成。",
            "id": "fallout-new-vegas_cmd_12",
            "syntax_type": "creation_hex",
            "framework_required": "Native Engine Console",
            "source": "https://fallout.fandom.com/wiki/Remnants_power_armor"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "nvse",
        "title": "New Vegas Script Extender (NVSE xNVSE)",
        "author": "xNVSE Team",
        "category": "框架 / 前置",
        "desc": "扩展 New Vegas 脚本功能的工具，常用于修复内存泄漏等原版问题，是许多 Mod 的前置。",
        "dependencies": [
          "None"
        ],
        "installPath": "Fallout New Vegas\\",
        "installSteps": [
          "1. 解压将 nvse_loader.exe 放入游戏根目录；",
          "2. 往后从 nvse_loader.exe 启动游戏。"
        ],
        "nexusUrl": "https://www.nexusmods.com/newvegas/mods/67883",
        "version": "6.4.9",
        "downloads": "5.0M",
        "endorsements": "54.6K",
        "checkedAt": "2026-11-20",
        "downloadUrl": "https://github.com/xNVSE/NVSE/releases/download/6.4.9/nvse_6_4_9.7z",
        "downloadFilename": "nvse_6_4_9.7z",
        "isDirect": true
      }
    ],
    "communityReviews": [],
    "steamAppId": 22380,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-05",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "1510068",
    "steamBuildUpdatedAt": "2018-05-08T22:34:07Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "xNVSE",
      "url": "https://github.com/xNVSE/NVSE"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先别急着进，等 xNVSE 和 NVSE 插件出对应版本再玩。",
      "en": "After a game update, wait for matching xNVSE and NVSE plugin builds before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2018-05-08（build 1510068），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先别急着进，等 xNVSE 和 NVSE 插件出对应版本再玩。",
    "latestSteamPatch": "Fallout Discounted for Steam Holiday Deals",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3819571572127262350"
  },
  {
    "id": "rimworld",
    "rank": 26,
    "title": "RimWorld",
    "titles": {
      "en": "RimWorld",
      "zh-CN": "边缘世界",
      "zh-TW": "边缘世界",
      "ja": "RimWorld",
      "ko": "RimWorld",
      "ru": "RimWorld",
      "de": "RimWorld",
      "es": "RimWorld"
    },
    "aliases": [
      "环世界",
      "边缘世界"
    ],
    "developer": "Ludeon Studios",
    "releaseYear": 2018,
    "genre": "Colony Sim Strategy",
    "steamRating": "98% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "ESC 选项勾选 '开发人员模式' (Development Mode)",
    "consoleEnableGuide": {
      "zh-CN": "按 ESC 进入选项 (Options) -> 勾选「开发者模式 (Development Mode)」。开启后屏幕顶部会常驻一排调试工具图标：God Mode 按钮开启后，放置建筑蓝图可以免研究、免材料且直接建成；Debug Actions Menu 可以用来生成物品和角色、触发事件等调试操作。",
      "en": "Press Esc, go into Options, and tick 'Development Mode.' Once it's on, a row of debug tool icons stays visible at the top of the screen: the God Mode button makes building blueprints go up instantly, with no research and no material cost; the Debug Actions Menu lets you spawn items and pawns, trigger events, and do other debug actions."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "RimWorld\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "harmony-rimworld",
        "title": "HarmonyRimWorld",
        "author": "pardeike (Andreas Pardeike)",
        "category": "核心前置 (Core Engine)",
        "desc": "必须放在 Core 官方核心包正下方的第一前置库。",
        "dependencies": [
          "None"
        ],
        "installPath": "RimWorld\\Mods\\Harmony\\",
        "installSteps": [
          "1. 将 Harmony 放入 Mods 目录；",
          "2. 游戏中模组管理器勾选并拖至第二位。"
        ],
        "nexusUrl": "https://github.com/pardeike/HarmonyRimWorld",
        "version": "3.0.4.0",
        "downloadUrl": "https://github.com/pardeike/HarmonyRimWorld/releases/download/v3.0.4.0/HarmonyMod.zip",
        "downloadFilename": "HarmonyMod.zip",
        "isDirect": true
      },
      {
        "id": "hugslib",
        "title": "RimworldHugsLib",
        "author": "UnlimitedHugs",
        "category": "核心前置 (Library)",
        "desc": "RimWorld 的 Mod 共享前置库：为依赖它的 Mod 提供设置菜单、版本更新公告，并可在游戏内按 Ctrl+F12 上传日志生成分享链接。",
        "dependencies": [
          "Harmony"
        ],
        "installPath": "RimWorld\\Mods\\HugsLib\\",
        "installSteps": [
          "1. 放入 Mods 目录，加载顺序排在 Harmony 与 Core 之后；",
          "2. 出错时可在游戏内按 Ctrl+F12 上传日志，把返回的链接发给 Mod 作者排查。"
        ],
        "nexusUrl": "https://github.com/UnlimitedHugs/RimworldHugsLib",
        "version": "12.0.0",
        "downloadUrl": "https://github.com/UnlimitedHugs/RimworldHugsLib/releases/download/v12.0.0/HugsLib_12.0.0.zip",
        "downloadFilename": "HugsLib_12.0.0.zip",
        "isDirect": true
      }
    ],
    "communityReviews": [],
    "steamAppId": 294100,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/294100/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-26",
    "heatTier": "violet",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27117547",
    "steamBuildUpdatedAt": "2026-12-03T21:19:59Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Harmony",
      "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2009463077"
    },
    "radarAdvice": {
      "zh-CN": "大版本更新后，先在 Mod 页确认已支持新版本再启用。",
      "en": "After a major update, enable mods only after their pages list support for the new version."
    },
    "radarSummary": "Steam 在 2026-12-03 推送了新版本（build 27117547）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "大版本更新后，先在 Mod 页确认已支持新版本再启用。",
    "latestSteamPatch": "Update 1.7 is out now",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567575126"
  },
  {
    "id": "project-zomboid",
    "rank": 27,
    "title": "Project Zomboid",
    "titles": {
      "en": "Project Zomboid",
      "zh-CN": "僵尸毁灭工程",
      "zh-TW": "僵尸毁灭工程",
      "ja": "Project Zomboid",
      "ko": "Project Zomboid",
      "ru": "Project Zomboid",
      "de": "Project Zomboid",
      "es": "Project Zomboid"
    },
    "aliases": [],
    "developer": "The Indie Stone",
    "releaseYear": 2013,
    "genre": "Isometric Survival Horror",
    "steamRating": "94% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Project Zomboid》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Project Zomboid does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Project Zomboid\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 108600,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/108600/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-25",
    "heatTier": "violet",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "26486631",
    "steamBuildUpdatedAt": "2026-11-09T14:03:25Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认订阅的 Mod 已适配新版本再启用。",
      "en": "After an update, enable subscribed mods only once they support the new version."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-11-09（build 26486631），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认订阅的 Mod 已适配新版本再启用。",
    "latestSteamPatch": "42.23.0-RC2 Pre-Release",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567577346"
  },
  {
    "id": "the-forest",
    "rank": 28,
    "title": "The Forest",
    "titles": {
      "en": "The Forest",
      "zh-CN": "森林",
      "zh-TW": "森林",
      "ja": "The Forest",
      "ko": "The Forest",
      "ru": "The Forest",
      "de": "The Forest",
      "es": "The Forest"
    },
    "aliases": [],
    "developer": "Endnight Games",
    "releaseYear": 2018,
    "genre": "Survival Horror",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《The Forest》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "The Forest does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "The Forest\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 242760,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/242760/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-13",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "20229486",
    "steamBuildUpdatedAt": "2025-10-03T17:00:09Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "ModAPI",
      "url": "https://modapi.survivetheforest.net/"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 ModAPI 和所用 Mod 支持新版本再用。",
      "en": "After an update, check that ModAPI and your mods support the new version before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-10-03（build 20229486），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 ModAPI 和所用 Mod 支持新版本再用。",
    "latestSteamPatch": "Unity security update",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1811772772517783"
  },
  {
    "id": "sons-of-the-forest",
    "rank": 29,
    "title": "Sons of the Forest",
    "titles": {
      "en": "Sons of the Forest",
      "zh-CN": "森林之子",
      "zh-TW": "森林之子",
      "ja": "Sons of the Forest",
      "ko": "Sons of the Forest",
      "ru": "Sons of the Forest",
      "de": "Sons of the Forest",
      "es": "Sons of the Forest"
    },
    "aliases": [
      "森林之子"
    ],
    "developer": "Endnight Games",
    "releaseYear": 2024,
    "genre": "Survival Horror",
    "steamRating": "86% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "在暂停菜单盲打 cheatstick 后按 F1 键",
    "consoleEnableGuide": {
      "zh-CN": "在游戏暂停界面中，不用打开任何输入框，直接用键盘盲打英文单词 cheatstick，然后按一下 F1 键检查指令是否生效。生效后可以用同样的方式继续盲打其他指令，不会出现可见的输入框；部分指令需要连续输入两次才会真正执行。",
      "en": "From the pause screen, without opening any text box, blind-type the word cheatstick on your keyboard, then press F1 to check whether it worked. Once it's active, you can keep entering other commands the same way — typed blind, with no visible input box — though some commands have to be typed twice in a row before they actually take effect."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "无敌模式开关 (God Mode)",
          "en": "God Mode"
        },
        "command": "godmode on",
        "desc": "开启后角色免疫所有伤害，再次输入可关闭。",
        "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "背包填满全部物品 (Add All Items)",
          "en": "Add All Items"
        },
        "command": "addallitems",
        "desc": "将游戏中所有物品加入背包，包括武器、工具与消耗品等。",
        "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "无限原木 (Log Hack)",
          "en": "Infinite Logs"
        },
        "command": "loghack on",
        "desc": "开启后原木数量无限，可切换木材种类。",
        "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "蓝图瞬间完成建造 (Instant Build)",
          "en": "Instant Book Build"
        },
        "command": "instantbookbuild",
        "desc": "开启后通过建筑手册放置的蓝图会直接完成建造，且不消耗材料。",
        "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Sons of the Forest\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Max Strength (力量满值)"
      },
      {
        "key": "Num 5",
        "action": "Max Hydration"
      },
      {
        "key": "Num 6",
        "action": "Max Fullness"
      },
      {
        "key": "Num 7",
        "action": "Max Rest"
      },
      {
        "key": "Num 8",
        "action": "Infinite Ammo/No Reload (无限弹药/无需换弹)"
      }
    ],
    "consoleCategories": [
      {
        "category": "官方控制台作弊指令 (Cheatstick Console)",
        "commands": [
          {
            "name": {
              "zh-CN": "无敌模式开关 (God Mode)",
              "en": "God Mode"
            },
            "code": "godmode on",
            "desc": "开启后角色免疫所有伤害，再次输入可关闭。",
            "id": "sons-of-the-forest_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "背包填满全部物品 (Add All Items)",
              "en": "Add All Items"
            },
            "code": "addallitems",
            "desc": "将游戏中所有物品加入背包，包括武器、工具与消耗品等。",
            "id": "sons-of-the-forest_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "无限原木 (Log Hack)",
              "en": "Infinite Logs"
            },
            "code": "loghack on",
            "desc": "开启后原木数量无限，可切换木材种类。",
            "id": "sons-of-the-forest_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "蓝图瞬间完成建造 (Instant Build)",
              "en": "Instant Book Build"
            },
            "code": "instantbookbuild",
            "desc": "开启后通过建筑手册放置的蓝图会直接完成建造，且不消耗材料。",
            "id": "sons-of-the-forest_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "刷出散弹枪 (Shotgun)",
              "en": "Spawn Shotgun"
            },
            "code": "spawnitem 358",
            "desc": "直接获得一把散弹枪。",
            "id": "sons-of-the-forest_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "刷出武士刀 (Katana)",
              "en": "Spawn Katana"
            },
            "code": "spawnitem 367",
            "desc": "直接获得一把武士刀，近战武器。",
            "id": "sons-of-the-forest_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "设置时间为正午 12 点",
              "en": "Set Noon"
            },
            "code": "settimeofday 12",
            "desc": "将游戏内时间设置为中午 12 点。",
            "id": "sons-of-the-forest_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://sonsoftheforest.wiki.gg/wiki/Console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "redapi-sotf",
        "title": "RedLoader",
        "author": "ToniMacaroni",
        "category": "核心前置 (Framework)",
        "desc": "森林之子的模组加载器与 SDK，提供统一的模组配置、UI 框架与调试工具。",
        "dependencies": [
          "None"
        ],
        "installPath": "Sons Of The Forest\\",
        "installSteps": [
          "1. 将 RedLoader 解压覆盖至游戏根目录；",
          "2. 往后所有模组放入 Mods 目录。"
        ],
        "nexusUrl": "https://github.com/ToniMacaroni/RedLoader",
        "version": "0.8.6",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 1326470,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1326470/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/sons-of-the-forest-trainer/",
      "version": "v1.0+",
      "optionsCount": 21,
      "lastUpdated": "2024-05-15",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 8",
              "action": "无限弹药/无需换弹 (Infinite Ammo/No Reload)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "获得全部物品 (Obtain All Items)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "时间流逝速度 (Time Pass Speed)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "设置游泳速度 (Set Swim Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "设置跳跃高度 (Set Jump Height)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "无限跳跃 (Infinite Jumps)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "力量满值 (Max Strength)"
            },
            {
              "key": "Num 5",
              "action": "Max Hydration"
            },
            {
              "key": "Num 6",
              "action": "Max Fullness"
            },
            {
              "key": "Num 7",
              "action": "Max Rest"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Open Debug Console"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-03",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "20228174",
    "steamBuildUpdatedAt": "2025-10-03T18:44:52Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "RedLoader",
      "url": "https://github.com/ToniMacaroni/RedLoader"
    },
    "radarAdvice": {
      "zh-CN": "更新后先确认 RedLoader 和所用 Mod 支持新版本再用。",
      "en": "After an update, check that RedLoader and your mods support the new version before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-10-03（build 20228174），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "更新后先确认 RedLoader 和所用 Mod 支持新版本再用。",
    "latestSteamPatch": "Unity security update",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1811772772517758"
  },
  {
    "id": "satisfactory",
    "rank": 30,
    "title": "Satisfactory",
    "titles": {
      "en": "Satisfactory",
      "zh-CN": "幸福工厂",
      "zh-TW": "幸福工厂",
      "ja": "Satisfactory",
      "ko": "Satisfactory",
      "ru": "Satisfactory",
      "de": "Satisfactory",
      "es": "Satisfactory"
    },
    "aliases": [
      "幸福工厂"
    ],
    "developer": "Coffee Stain Studios",
    "releaseYear": 2024,
    "genre": "Automation Factory Building",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "Ctrl + Shift + L 激活后按 ~ 键",
    "consoleEnableGuide": {
      "zh-CN": "游戏内随时按下 §/`/~ 键（具体哪个键看你的键盘布局）即可打开调试控制台，但它只能查看坐标、辐射源列表这类调试信息，或者关闭雾效、开启 FPS 计数器之类的显示选项，不能用来作弊（比如刷物品）。如果想要飞行模式、取消建筑耗电之类的效果，应该在新建游戏时选择 Creative Mode（1.2 版之前叫 Advanced Game Settings），里面可以直接勾选 Flight Mode、No Power 等选项。",
      "en": "In-game, press §/`/~ (whichever one is on your keyboard) at any time to open the debug console — but it's only for debug data such as coordinates or a list of radiation sources, or for toggling display options like disabling fog or an FPS counter; it cannot be used to cheat (e.g. to spawn items). If you want things like Flight Mode or removing the power requirement, start a new game and pick Creative Mode (called Advanced Game Settings before Update 1.2), where you can tick options such as Flight Mode and No Power directly."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "渲染分辨率设为 100%（原生）",
          "en": "Screen Percentage"
        },
        "command": "r.ScreenPercentage 100",
        "desc": "将内部渲染分辨率设为输出分辨率的 100%，避免动态分辨率缩放造成的画面模糊。",
        "source": "https://satisfactory.wiki.gg/wiki/Debug_console"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Satisfactory\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Edit Items Quantity"
      },
      {
        "key": "Num 3",
        "action": "Max Inventory Size"
      },
      {
        "key": "Num 4",
        "action": "Ignore Crafting Requirements (无视制作需求)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Power (无限电力)"
      },
      {
        "key": "Num 6",
        "action": "Super Speed (Move Speed) (超级速度)"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Num 8",
        "action": "Super Jump (超级跳跃)"
      }
    ],
    "consoleCategories": [
      {
        "category": "官方高级游戏设置与指令 (Advanced Settings)",
        "commands": [
          {
            "name": {
              "zh-CN": "渲染分辨率设为 100%（原生）",
              "en": "Screen Percentage"
            },
            "code": "r.ScreenPercentage 100",
            "desc": "将内部渲染分辨率设为输出分辨率的 100%，避免动态分辨率缩放造成的画面模糊。",
            "id": "satisfactory_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://satisfactory.wiki.gg/wiki/Debug_console"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "ficsit-app",
        "title": "Satisfactory Mod Manager",
        "author": "satisfactorymodding",
        "category": "安装器工具 (Installer)",
        "desc": "卫星工厂的模组管理器：在客户端里选择模组安装，自动下载依赖，并可管理多套模组配置。",
        "dependencies": [
          "None"
        ],
        "installPath": "Satisfactory\\",
        "installSteps": [
          "1. 运行 SMM 客户端，自动检测游戏安装路径；",
          "2. 勾选所需 MOD 点击 Launch Game 生效。"
        ],
        "nexusUrl": "https://github.com/satisfactorymodding/SatisfactoryModManager",
        "version": "v3.2.0",
        "downloadUrl": "https://github.com/satisfactorymodding/SatisfactoryModManager/releases/download/v3.2.0/SatisfactoryModManager-Setup.exe",
        "downloadFilename": "SatisfactoryModManager-Setup.exe",
        "isDirect": true
      }
    ],
    "communityReviews": [],
    "steamAppId": 526870,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/526870/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/satisfactory-trainer/",
      "version": "v1.0-v1.2+",
      "optionsCount": 10,
      "lastUpdated": "2026-06-07",
      "platforms": [
        "Steam",
        "Epic Games Store"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 9",
              "action": "无坠落伤害 (No Fall Damage)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 2",
              "action": "Edit Items Quantity"
            },
            {
              "key": "Num 3",
              "action": "Max Inventory Size"
            },
            {
              "key": "Num 4",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 6",
              "action": "超级速度 (Super Speed (Move Speed))"
            },
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Num 8",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "无限电力 (Infinite Power)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-21",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27064678",
    "steamBuildUpdatedAt": "2026-12-01T18:19:46Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Satisfactory Mod Loader (SML)",
      "url": "https://docs.ficsit.app/satisfactory-modding/latest/"
    },
    "radarAdvice": {
      "zh-CN": "大更新或换引擎版本后 Mod 多半失效，先等 SML 和 Mod 更新；小补丁风险较低。",
      "en": "Major or engine updates usually break mods; wait for SML and mod updates. Minor patches are lower risk."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 27064678）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "大更新或换引擎版本后 Mod 多半失效，先等 SML 和 Mod 更新；小补丁风险较低。",
    "latestSteamPatch": "FICS*MAS 2026 available now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460853004625"
  },
  {
    "id": "factorio",
    "rank": 31,
    "title": "Factorio",
    "titles": {
      "en": "Factorio",
      "zh-CN": "异星工厂",
      "zh-TW": "异星工厂",
      "ja": "Factorio",
      "ko": "Factorio",
      "ru": "Factorio",
      "de": "Factorio",
      "es": "Factorio"
    },
    "aliases": [
      "异星工厂"
    ],
    "developer": "Wube Software",
    "releaseYear": 2020,
    "genre": "Factory Simulation Strategy",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "~ 键 或 / 键",
    "consoleEnableGuide": {
      "zh-CN": "游戏内随时按下 ~ 或 / 呼出控制台输入 Lua 指令。注意：一旦使用了脚本类/作弊类指令，该存档的 Steam 成就就会被永久禁用，无法恢复。",
      "en": "In-game, press ~ or / at any time to open the console and enter Lua commands. Note: once you use a scripting/cheat command, Steam achievements are permanently disabled for that save — they cannot be turned back on."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "开启免费创造模式 (Cheat Mode)",
          "en": "Free Cheat Mode"
        },
        "command": "/c game.player.cheat_mode = true",
        "desc": "开启后合成物品免费且不消耗材料。",
        "source": "https://wiki.factorio.com/Console"
      },
      {
        "name": {
          "zh-CN": "解锁并研发所有科技",
          "en": "Research All Tech"
        },
        "command": "/c game.player.force.research_all_technologies()",
        "desc": "立即解锁并完成所有科技的研究，无需消耗科技瓶。",
        "source": "https://wiki.factorio.com/Console"
      },
      {
        "name": {
          "zh-CN": "大幅提升手动合成速度",
          "en": "100x Crafting Speed"
        },
        "command": "/c game.player.force.manual_crafting_speed_modifier = 100",
        "desc": "将手动合成速度加成设置为 100，大幅加快手动制作物品的速度。",
        "source": "https://wiki.factorio.com/Console"
      },
      {
        "name": {
          "zh-CN": "刷出动力装甲 MK2",
          "en": "Power Armor MK2"
        },
        "command": "/c game.player.insert{name=\"power-armor-mk2\", count=1}",
        "desc": "获得动力装甲 MK2，是游戏内护甲插槽格数最多的护甲之一。",
        "source": "https://wiki.factorio.com/Console"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Factorio\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [
      {
        "category": "官方 Lua 作弊创造指令 (Lua Cheats)",
        "commands": [
          {
            "name": {
              "zh-CN": "开启免费创造模式 (Cheat Mode)",
              "en": "Free Cheat Mode"
            },
            "code": "/c game.player.cheat_mode = true",
            "desc": "开启后合成物品免费且不消耗材料。",
            "id": "factorio_cmd_1",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Console"
          },
          {
            "name": {
              "zh-CN": "解锁并研发所有科技",
              "en": "Research All Tech"
            },
            "code": "/c game.player.force.research_all_technologies()",
            "desc": "立即解锁并完成所有科技的研究，无需消耗科技瓶。",
            "id": "factorio_cmd_2",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Console"
          },
          {
            "name": {
              "zh-CN": "大幅提升手动合成速度",
              "en": "100x Crafting Speed"
            },
            "code": "/c game.player.force.manual_crafting_speed_modifier = 100",
            "desc": "将手动合成速度加成设置为 100，大幅加快手动制作物品的速度。",
            "id": "factorio_cmd_3",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Console"
          },
          {
            "name": {
              "zh-CN": "刷出动力装甲 MK2",
              "en": "Power Armor MK2"
            },
            "code": "/c game.player.insert{name=\"power-armor-mk2\", count=1}",
            "desc": "获得动力装甲 MK2，是游戏内护甲插槽格数最多的护甲之一。",
            "id": "factorio_cmd_4",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Console"
          },
          {
            "name": {
              "zh-CN": "刷出 1000 条蓝色传送带",
              "en": "Express Belts x1000"
            },
            "code": "/c game.player.insert{name=\"express-transport-belt\", count=1000}",
            "desc": "获得 1000 条游戏中速度最快的传送带（express-transport-belt）。",
            "id": "factorio_cmd_5",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Express_transport_belt"
          },
          {
            "name": {
              "zh-CN": "清除敌对移动单位 (Kill All Enemies)",
              "en": "Kill All Enemies"
            },
            "code": "/c game.forces[\"enemy\"].kill_all_units()",
            "desc": "杀死地图上已生成的敌对移动单位（虫子），但不会摧毁虫巢/基地。",
            "id": "factorio_cmd_6",
            "syntax_type": "lua_function",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.factorio.com/Console"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "helmod",
        "title": "Helmod: Assistant for planning your factory",
        "author": "Helfima",
        "category": "生产规划 (Utility)",
        "desc": "异星工厂生产规划工具，可计算所需原料、产物、机器、模块和信标数量，以及电力产耗。",
        "dependencies": [
          "None"
        ],
        "installPath": "Factorio\\mods\\",
        "installSteps": [
          "1. 在游戏主菜单“模组”选项内在线搜索 Helmod 并下载；",
          "2. 游戏中点击左上角放大镜图标进行计算。"
        ],
        "nexusUrl": "https://mods.factorio.com/mod/helmod",
        "version": "2.3.6",
        "downloads": "552.3K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 427520,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/427520/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-02",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26700955",
    "steamBuildUpdatedAt": "2026-11-23T14:36:23Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后到主菜单的 Mods 里检查并更新 Mod。",
      "en": "After an update, check for mod updates in the main menu's Mods section."
    },
    "radarSummary": "Steam 在 2026-11-23 推送了新版本（build 26700955）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后到主菜单的 Mods 里检查并更新 Mod。",
    "latestSteamPatch": "Factorio 2.1.25 released as stable",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110441907"
  },
  {
    "id": "cities-skylines",
    "rank": 32,
    "title": "Cities: Skylines",
    "titles": {
      "en": "Cities: Skylines",
      "zh-CN": "城市：天际线",
      "zh-TW": "城市：天际线",
      "ja": "Cities: Skylines",
      "ko": "Cities: Skylines",
      "ru": "Cities: Skylines",
      "de": "Cities: Skylines",
      "es": "Cities: Skylines"
    },
    "aliases": [
      "城市天际线"
    ],
    "developer": "Colossal Order",
    "releaseYear": 2015,
    "genre": "City Builder Simulation",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Cities: Skylines》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Cities: Skylines does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Cities: Skylines\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 255710,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/255710/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-24",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "25432556",
    "steamBuildUpdatedAt": "2026-11-24T08:59:00Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认订阅的 Mod 已适配新版本再启用。",
      "en": "After an update, enable subscribed mods only once they support the new version."
    },
    "radarSummary": "Steam 在 2026-11-24 推送了新版本（build 25432556）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后先确认订阅的 Mod 已适配新版本再启用。",
    "latestSteamPatch": "Estates & Escapes is out now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110445409"
  },
  {
    "id": "civ-6",
    "rank": 33,
    "title": "Sid Meier's Civilization VI",
    "titles": {
      "en": "Sid Meier's Civilization VI",
      "zh-CN": "文明 6",
      "zh-TW": "文明 6",
      "ja": "Sid Meier's Civilization VI",
      "ko": "Sid Meier's Civilization VI",
      "ru": "Sid Meier's Civilization VI",
      "de": "Sid Meier's Civilization VI",
      "es": "Sid Meier's Civilization VI"
    },
    "aliases": [
      "文明6",
      "文明"
    ],
    "developer": "Firaxis Games",
    "releaseYear": 2016,
    "genre": "Turn-Based 4X Strategy",
    "steamRating": "86% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Sid Meier's Civilization VI》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Sid Meier's Civilization VI does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Sid Meier's Civilization VI\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Gold (无限金币)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Faith (无限信仰)"
      },
      {
        "key": "Num 3",
        "action": "One Turn Research"
      },
      {
        "key": "Num 4",
        "action": "One Turn Civics"
      },
      {
        "key": "Num 5",
        "action": "Add Influence (增加影响力)"
      },
      {
        "key": "Num 6",
        "action": "Units Infinite Moves"
      },
      {
        "key": "Num 7",
        "action": "Units Infinite Health"
      },
      {
        "key": "Num 8",
        "action": "One Turn Building/Recruit"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 289070,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/sid-meiers-civilization-vi-trainer/",
      "version": "v1.0-v20221215+",
      "optionsCount": 22,
      "lastUpdated": "2022-12-22",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 7",
              "action": "Units Infinite Health"
            },
            {
              "key": "Alt+Num 7",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限金币 (Infinite Gold)"
            },
            {
              "key": "Num 8",
              "action": "One Turn Building/Recruit"
            },
            {
              "key": "Num 9",
              "action": "Get All Resources"
            },
            {
              "key": "PageUp",
              "action": "增加金币 (Add Gold)"
            },
            {
              "key": "PageDown",
              "action": "Infinite Builder Usage"
            },
            {
              "key": "Alt+Num 1",
              "action": "Set AI Gold To 0"
            },
            {
              "key": "Alt+Num 8",
              "action": "AI Can’t Build/Recruit"
            },
            {
              "key": "Alt+Num 9",
              "action": "Set AI Resources To 0"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 5",
              "action": "增加影响力 (Add Influence)"
            },
            {
              "key": "Num 0",
              "action": "Units Can Level Up"
            },
            {
              "key": "Alt+Num 5",
              "action": "Set AI Influence To 0"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "无限信仰 (Infinite Faith)"
            },
            {
              "key": "Num 3",
              "action": "One Turn Research"
            },
            {
              "key": "Num 4",
              "action": "One Turn Civics"
            },
            {
              "key": "Num 6",
              "action": "Units Infinite Moves"
            },
            {
              "key": "Num .",
              "action": "Player Cities Max Population"
            },
            {
              "key": "Alt+Num 2",
              "action": "Set AI Faith To 0"
            },
            {
              "key": "Alt+Num 3",
              "action": "AI Can’t Complete Research"
            },
            {
              "key": "Alt+Num 4",
              "action": "AI Can’t Complete Civics"
            },
            {
              "key": "Alt+Num 6",
              "action": "AI Units Can’t Move"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-08",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26595377",
    "steamBuildUpdatedAt": "2026-11-19T18:59:18Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认订阅的 Mod 已适配新版本再启用。",
      "en": "After an update, enable subscribed mods only once they support the new version."
    },
    "radarSummary": "风灵月影修改器最后更新于 2022-12-22，早于 Steam 当前版本（2026-11-19，build 26595377），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "更新后先确认订阅的 Mod 已适配新版本再启用。",
    "latestSteamPatch": "Share Your Thoughts in Our Civ VI Community Survey",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567574775"
  },
  {
    "id": "crusader-kings-3",
    "rank": 34,
    "title": "Crusader Kings III",
    "titles": {
      "en": "Crusader Kings III",
      "zh-CN": "十字军之王 3",
      "zh-TW": "十字军之王 3",
      "ja": "Crusader Kings III",
      "ko": "Crusader Kings III",
      "ru": "Crusader Kings III",
      "de": "Crusader Kings III",
      "es": "Crusader Kings III"
    },
    "aliases": [
      "十字军之王3",
      "十字军之王",
      "ck3"
    ],
    "developer": "Paradox Development Studio",
    "releaseYear": 2020,
    "genre": "Historical Grand Strategy",
    "steamRating": "92% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "Steam 库右键属性 -> 启动选项中加入 -debug_mode。进游戏按下 ~ 或 Shift + Alt + C 即可呼出开发者控制台。",
      "en": "In Steam, right-click the game -> Properties, and add -debug_mode to the launch options. In-game, press ~ or Shift + Alt + C to open the developer console."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "外交全员赞同 (Yesmen)",
          "en": "Yesmen Mode"
        },
        "command": "yesmen",
        "desc": "开启后 AI 角色会接受你发出的各类提议（如宣战、联姻、授予头衔等）。再次输入可关闭。",
        "source": "https://ck3.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "建筑瞬间完工 (Quick Build)",
          "en": "Instant Build"
        },
        "command": "instabuild",
        "desc": "开启后玩家直属领地内的在建建筑立即完工，新开始的建造改为一天完成，军队也会立即补满。再次输入可关闭。",
        "source": "https://ck3.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "解锁全时代文化科技革新",
          "en": "Discover All Eras"
        },
        "command": "discover_all_eras",
        "desc": "解锁角色所属文化的全部时代科技革新。",
        "source": "https://ck3.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "国库增加 50,000 金币",
          "en": "Add 50,000 Gold"
        },
        "command": "gold 50000",
        "desc": "给玩家角色增加 50,000 金币，可用于招募雇佣兵或赏赐封臣。",
        "source": "https://ck3.paradoxwikis.com/Console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Crusader Kings III\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Edit Health (修改生命)"
      },
      {
        "key": "Num 2",
        "action": "Edit Gold (修改金币)"
      },
      {
        "key": "Num 3",
        "action": "Edit Prestige (修改威望)"
      },
      {
        "key": "Num 4",
        "action": "Max Level of Fame"
      },
      {
        "key": "Num 5",
        "action": "Edit Piety"
      },
      {
        "key": "Num 6",
        "action": "Max Level of Devotion"
      },
      {
        "key": "Num 7",
        "action": "Edit Influence (修改影响力)"
      },
      {
        "key": "Num 8",
        "action": "Max Level of Influence"
      }
    ],
    "consoleCategories": [
      {
        "category": "外交与科技指令 (Diplomacy & Innovations)",
        "commands": [
          {
            "name": {
              "zh-CN": "外交全员赞同 (Yesmen)",
              "en": "Yesmen Mode"
            },
            "code": "yesmen",
            "desc": "开启后 AI 角色会接受你发出的各类提议（如宣战、联姻、授予头衔等）。再次输入可关闭。",
            "id": "crusader-kings-3_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "建筑瞬间完工 (Quick Build)",
              "en": "Instant Build"
            },
            "code": "instabuild",
            "desc": "开启后玩家直属领地内的在建建筑立即完工，新开始的建造改为一天完成，军队也会立即补满。再次输入可关闭。",
            "id": "crusader-kings-3_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "解锁全时代文化科技革新",
              "en": "Discover All Eras"
            },
            "code": "discover_all_eras",
            "desc": "解锁角色所属文化的全部时代科技革新。",
            "id": "crusader-kings-3_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          }
        ]
      },
      {
        "category": "💰 国库财富与声望虔诚 (Treasury & Piety)",
        "commands": [
          {
            "name": {
              "zh-CN": "国库增加 50,000 金币",
              "en": "Add 50,000 Gold"
            },
            "code": "gold 50000",
            "desc": "给玩家角色增加 50,000 金币，可用于招募雇佣兵或赏赐封臣。",
            "id": "crusader-kings-3_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "领主威望增加 10,000 点",
              "en": "Add 10,000 Prestige"
            },
            "code": "add_prestige 10000",
            "desc": "给玩家角色增加 10,000 点威望。",
            "id": "crusader-kings-3_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "领主虔诚增加 5,000 点",
              "en": "Add 5,000 Piety"
            },
            "code": "add_piety 5000",
            "desc": "给玩家角色增加 5,000 点虔诚。",
            "id": "crusader-kings-3_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          }
        ]
      },
      {
        "category": "基因与外貌特质 (Genetic & Appearance Traits)",
        "commands": [
          {
            "name": {
              "zh-CN": "赋予天才特质 (Genius)",
              "en": "Add Trait Genius"
            },
            "code": "add_trait intellect_good_3",
            "desc": "外交、军事、管理、谋略、学识各 +5，专精经验获取 +30%。",
            "id": "crusader-kings-3_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "赋予美貌特质 (Beautiful)",
              "en": "Add Trait Beautiful"
            },
            "code": "add_trait beauty_good_3",
            "desc": "外交 +3，生育力 +30%，获得有魅力倾向角色的好感加成。",
            "id": "crusader-kings-3_cmd_8",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "赋予大力士特质 (Herculean)",
              "en": "Add Trait Herculean"
            },
            "code": "add_trait physique_good_3",
            "desc": "勇武 +8，健康 +1，并获得好感加成，控制体重更容易。",
            "id": "crusader-kings-3_cmd_9",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "返老还童年轻 10 岁",
              "en": "Younger 10 Years"
            },
            "code": "age -10",
            "desc": "角色年龄减少 10 岁。",
            "id": "crusader-kings-3_cmd_10",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://ck3.paradoxwikis.com/Console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "cfp",
        "title": "Community Flavor Pack",
        "author": "El Tyranos",
        "category": "历史服饰沉浸 (Immersion)",
        "desc": "为角色新增大量 867–1453 年历史服饰与配饰，不改变游戏玩法，可通过游戏规则调整显示程度。",
        "dependencies": [
          "None"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Paradox Interactive\\Crusader Kings III\\mod\\",
        "installSteps": [
          "1. 在 Paradox 启动器播放集 (Playset) 中激活；",
          "2. 兼容铁人模式与绝大多数地图拓展。"
        ],
        "nexusUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=2220098919",
        "version": "3.3.8",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 1158310,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1158310/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/crusader-kings-iii-trainer/",
      "version": "v1.0-v1.21+",
      "optionsCount": 23,
      "lastUpdated": "2026-11-26",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "修改生命 (Edit Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 2",
              "action": "修改金币 (Edit Gold)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 3",
              "action": "修改威望 (Edit Prestige)"
            },
            {
              "key": "Num 4",
              "action": "Max Level of Fame"
            },
            {
              "key": "Num 6",
              "action": "Max Level of Devotion"
            },
            {
              "key": "Num 7",
              "action": "修改影响力 (Edit Influence)"
            },
            {
              "key": "Num 8",
              "action": "Max Level of Influence"
            },
            {
              "key": "Num 0",
              "action": "Max Level of Splendor"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "Edit Piety"
            },
            {
              "key": "Num 9",
              "action": "Edit Renown"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Provisions"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Herds"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Treasury"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Dread"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Stress"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Merit"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit Legitimacy"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Diplomacy"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Martial"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Stewardship"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Intrigue"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Learning"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Prowess"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-13",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27144411",
    "steamBuildUpdatedAt": "2026-12-04T14:31:41Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后先确认订阅的 Mod 已适配新版本再启用。",
      "en": "After an update, enable subscribed mods only once they support the new version."
    },
    "radarSummary": "Steam 在 2026-12-04 推送了新版本（build 27144411）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后先确认订阅的 Mod 已适配新版本再启用。",
    "latestSteamPatch": "Update 1.21.1",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567572742"
  },
  {
    "id": "hearts-of-iron-4",
    "rank": 35,
    "title": "Hearts of Iron IV",
    "titles": {
      "en": "Hearts of Iron IV",
      "zh-CN": "钢铁雄心 4",
      "zh-TW": "钢铁雄心 4",
      "ja": "Hearts of Iron IV",
      "ko": "Hearts of Iron IV",
      "ru": "Hearts of Iron IV",
      "de": "Hearts of Iron IV",
      "es": "Hearts of Iron IV"
    },
    "aliases": [
      "钢铁雄心4",
      "钢铁雄心",
      "钢4",
      "hoi4"
    ],
    "developer": "Paradox Development Studio",
    "releaseYear": 2016,
    "genre": "Grand Strategy Wargame",
    "steamRating": "92% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键) 或 Shift + 2",
    "consoleEnableGuide": {
      "zh-CN": "单人游戏中直接按下键盘左上角的 ~ 键，即可唤出控制台输入指令。",
      "en": "In a single-player game, press the ~ key in the top-left corner of your keyboard to open the console and enter commands."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "瞬间建造开关 (Instant Construction)",
          "en": "Instant Construction"
        },
        "command": "ic",
        "desc": "开启后所有建造项目（含舰船）立即完成，对 AI 同样生效。再次输入可关闭。",
        "source": "https://hoi4.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "瞬间研发全部科技",
          "en": "Research All Tech"
        },
        "command": "research all",
        "desc": "输入 research all 立即完成所有科技的研究。",
        "source": "https://hoi4.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "关闭战争迷雾 (FOW)",
          "en": "Remove Fog of War"
        },
        "command": "fow",
        "desc": "关闭战争迷雾，可看到侦察范围外的地图信息。",
        "source": "https://hoi4.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "增加 2000 点政治点数 (PP)",
          "en": "Add 2,000 Political Power"
        },
        "command": "pp 2000",
        "desc": "给玩家增加 2,000 点政治点数，可用于改组内阁、任命部长与推进国策等。",
        "source": "https://hoi4.paradoxwikis.com/Console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Hearts of Iron IV\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Political Power"
      },
      {
        "key": "Num 2",
        "action": "Max Stability"
      },
      {
        "key": "Num 3",
        "action": "Max War Support"
      },
      {
        "key": "Num 4",
        "action": "Infinite Manpower"
      },
      {
        "key": "Num 5",
        "action": "Infinite Command Power"
      },
      {
        "key": "Num 6",
        "action": "Infinite Army Experience"
      },
      {
        "key": "Num 7",
        "action": "Infinite Navy Experience"
      },
      {
        "key": "Num 8",
        "action": "Infinite Air Experience"
      }
    ],
    "consoleCategories": [
      {
        "category": "👑 军工速建与全科技树研发 (Industry & Full Tech Tree)",
        "commands": [
          {
            "name": {
              "zh-CN": "瞬间建造开关 (Instant Construction)",
              "en": "Instant Construction"
            },
            "code": "ic",
            "desc": "开启后所有建造项目（含舰船）立即完成，对 AI 同样生效。再次输入可关闭。",
            "id": "hearts-of-iron-4_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "瞬间研发全部科技",
              "en": "Research All Tech"
            },
            "code": "research all",
            "desc": "输入 research all 立即完成所有科技的研究。",
            "id": "hearts-of-iron-4_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "关闭战争迷雾 (FOW)",
              "en": "Remove Fog of War"
            },
            "code": "fow",
            "desc": "关闭战争迷雾，可看到侦察范围外的地图信息。",
            "id": "hearts-of-iron-4_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          }
        ]
      },
      {
        "category": "💰 政治点数与兵力池动员 (Politics & Manpower)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 2000 点政治点数 (PP)",
              "en": "Add 2,000 Political Power"
            },
            "code": "pp 2000",
            "desc": "给玩家增加 2,000 点政治点数，可用于改组内阁、任命部长与推进国策等。",
            "id": "hearts-of-iron-4_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "指挥点数加满 100 点 (CP)",
              "en": "Add 100 Command Power"
            },
            "code": "cp 100",
            "desc": "给玩家增加指挥点数（上限 100），用于将领特质培养等用途。",
            "id": "hearts-of-iron-4_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "增加 200 万后备动员兵力池",
              "en": "Add 2,000,000 Manpower"
            },
            "code": "manpower 2000000",
            "desc": "给玩家增加人力（预备役兵力池）。",
            "id": "hearts-of-iron-4_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "为选中指挥官增加经验值 (Army/Navy/Air XP)",
              "en": "Add XP to Selected Leader"
            },
            "code": "gain_xp 500",
            "desc": "为当前选中的单个指挥官/舰队提督增加经验值，不会直接影响未选中的其他指挥官或三军整体经验池（全局经验池命令是另一个 'xp' 命令）",
            "id": "hearts-of-iron-4_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          }
        ]
      },
      {
        "category": "⚔️ 军火库先进重装备入库 (Advanced Military Equipment)",
        "commands": [
          {
            "name": {
              "zh-CN": "军械库增加 50,000 件三级步兵装备",
              "en": "Add 50,000 Infantry Rifles"
            },
            "code": "ae 50000 infantry_equipment_3",
            "desc": "把 50,000 件三级步兵装备（infantry_equipment_3）加入装备库存，可用于新建或换装部队。",
            "id": "hearts-of-iron-4_cmd_8",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4commands.com/equipment/infantry-equipment-3"
          },
          {
            "name": {
              "zh-CN": "军械库增加 5,000 件现代主战坦克装备",
              "en": "Add 5,000 Modern Tanks"
            },
            "code": "ae 5000 modern_tank_equipment_1",
            "desc": "把 5,000 件现代主战坦克装备（modern_tank_equipment_1）加入装备库存。",
            "id": "hearts-of-iron-4_cmd_9",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4commands.com/equipment/modern-tank-equipment-1"
          },
          {
            "name": {
              "zh-CN": "直接获取 100 枚战略原子弹",
              "en": "Add 100 Nukes"
            },
            "code": "nuke 100",
            "desc": "给玩家增加 100 枚核弹库存。",
            "id": "hearts-of-iron-4_cmd_10",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "吞并目标国家 (Annex)",
              "en": "Annex Country"
            },
            "code": "annex [TAG]",
            "desc": "对目标国家发起吞并流程，例如 annex FRA 针对法国。",
            "id": "hearts-of-iron-4_cmd_11",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://hoi4.paradoxwikis.com/Console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "road-to-56",
        "title": "The Road to 56",
        "author": "Road to 56 / deliciousmods",
        "category": "全面拓展 (Total Overhaul)",
        "desc": "钢铁雄心4的大型扩展模组，重做了几乎所有中小国家的专属国策树，并将时间线延伸至 1956 年。",
        "dependencies": [
          "None"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Paradox Interactive\\Hearts of Iron IV\\mod\\",
        "installSteps": [
          "1. 在启动器中添加至 Playset 并启用；",
          "2. 可配合汉化包使用。"
        ],
        "nexusUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=820260968",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 394360,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/394360/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/hearts-of-iron-iv-trainer/",
      "version": "v1.10.3-v1.19+",
      "optionsCount": 12,
      "lastUpdated": "2026-06-14",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 2",
              "action": "Max Stability"
            },
            {
              "key": "Num 6",
              "action": "Infinite Army Experience"
            },
            {
              "key": "Num 7",
              "action": "Infinite Navy Experience"
            },
            {
              "key": "Num 8",
              "action": "Infinite Air Experience"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 0",
              "action": "One Day Research"
            },
            {
              "key": "Num .",
              "action": "One Day Construction"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 1",
              "action": "Infinite Political Power"
            },
            {
              "key": "Num 3",
              "action": "Max War Support"
            },
            {
              "key": "Num 4",
              "action": "Infinite Manpower"
            },
            {
              "key": "Num 5",
              "action": "Infinite Command Power"
            },
            {
              "key": "Num 9",
              "action": "Infinite Factories"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Change World Tension"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-24",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26921304",
    "steamBuildUpdatedAt": "2026-11-26T12:59:45Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "大版本更新后创意工坊 Mod 常要等作者适配；急着玩可在 Steam 属性「测试版」里切回旧版本。",
      "en": "Big updates often break Workshop mods until authors catch up; roll back via Steam Properties > Betas."
    },
    "radarSummary": "Steam 在 2026-11-26 推送了新版本（build 26921304）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "大版本更新后创意工坊 Mod 常要等作者适配；急着玩可在 Steam 属性「测试版」里切回旧版本。",
    "latestSteamPatch": "HOI IV: The Price of Peace | Dev Corner - The Burma Fantasy",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460853003561"
  },
  {
    "id": "stellaris",
    "rank": 36,
    "title": "Stellaris",
    "titles": {
      "en": "Stellaris",
      "zh-CN": "群星",
      "zh-TW": "群星",
      "ja": "Stellaris",
      "ko": "Stellaris",
      "ru": "Stellaris",
      "de": "Stellaris",
      "es": "Stellaris"
    },
    "aliases": [
      "群星"
    ],
    "developer": "Paradox Development Studio",
    "releaseYear": 2016,
    "genre": "Sci-Fi 4X Strategy",
    "steamRating": "88% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "非铁人模式下，单人游戏里直接按 ~ 键即可呼出控制台输入指令。",
      "en": "Outside Ironman mode, in a single-player game, press ~ to open the console and enter commands."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "瞬间建造开关 (Instant Build)",
          "en": "Instant Build"
        },
        "command": "instant_build",
        "desc": "开启后建筑与升级立即完成，资源仓储上限变为无限，对 AI 帝国同样生效。再次输入可关闭。",
        "source": "https://stellaris.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "研发除可重复科技外的所有科技",
          "en": "Research All Tech"
        },
        "command": "research_all_technologies 1",
        "desc": "立即研发除可重复科技外的所有科技；参数 1 还包含太空生物与天灾危机相关科技。",
        "source": "https://stellaris.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "舰船免疫伤害 (无敌)",
          "en": "Invulnerable Ships"
        },
        "command": "invincible",
        "desc": "开启后玩家所有舰船不会受到任何伤害。",
        "source": "https://stellaris.paradoxwikis.com/Console_commands"
      },
      {
        "name": {
          "zh-CN": "对选中舰队造成 99999 点伤害",
          "en": "Damage Target 99999"
        },
        "command": "damage 99999",
        "desc": "对选中舰队内的所有舰船造成 99999 点船体伤害。",
        "source": "https://stellaris.paradoxwikis.com/Console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Stellaris\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Instant Research (瞬间研究)"
      },
      {
        "key": "Num 2",
        "action": "Instant Construction/Recruit"
      },
      {
        "key": "Num 3",
        "action": "Construction Ship Instant Construction"
      },
      {
        "key": "Num 4",
        "action": "Instant Survey"
      },
      {
        "key": "Num 5",
        "action": "Instant Build Megastructures"
      },
      {
        "key": "Num 6",
        "action": "Selected Unit: Infinite Health (无限生命)"
      },
      {
        "key": "Num 7",
        "action": "Selected Unit: Infinite Armor (无限护甲)"
      },
      {
        "key": "Num 8",
        "action": "Selected Unit: Infinite Shield (无限护盾)"
      }
    ],
    "consoleCategories": [
      {
        "category": "巨构与科技指令 (Mega-Structures & Technology)",
        "commands": [
          {
            "name": {
              "zh-CN": "瞬间建造开关 (Instant Build)",
              "en": "Instant Build"
            },
            "code": "instant_build",
            "desc": "开启后建筑与升级立即完成，资源仓储上限变为无限，对 AI 帝国同样生效。再次输入可关闭。",
            "id": "stellaris_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "研发除可重复科技外的所有科技",
              "en": "Research All Tech"
            },
            "code": "research_all_technologies 1",
            "desc": "立即研发除可重复科技外的所有科技；参数 1 还包含太空生物与天灾危机相关科技。",
            "id": "stellaris_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "舰船免疫伤害 (无敌)",
              "en": "Invulnerable Ships"
            },
            "code": "invincible",
            "desc": "开启后玩家所有舰船不会受到任何伤害。",
            "id": "stellaris_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "对选中舰队造成 99999 点伤害",
              "en": "Damage Target 99999"
            },
            "code": "damage 99999",
            "desc": "对选中舰队内的所有舰船造成 99999 点船体伤害。",
            "id": "stellaris_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          }
        ]
      },
      {
        "category": "💰 战略资源与飞升凝聚力 (Resources & Unity)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 50,000 战略合金 (Alloys)",
              "en": "Add 50,000 Alloys"
            },
            "code": "alloys 50000",
            "desc": "给玩家增加 50,000 点合金（Alloys）资源。",
            "id": "stellaris_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "增加 100,000 能量币 (Energy)",
              "en": "Add 100,000 Energy"
            },
            "code": "cash 100000",
            "desc": "给玩家增加 100,000 点能量币（Energy）资源。",
            "id": "stellaris_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "增加 50,000 帝国凝聚力 (Unity)",
              "en": "Add 50,000 Unity"
            },
            "code": "unity 50000",
            "desc": "给玩家增加 50,000 点凝聚力（Unity）资源，可用于解锁传统与飞升天赋。",
            "id": "stellaris_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          },
          {
            "name": {
              "zh-CN": "增加 1000 政治影响力 (Influence)",
              "en": "Add 1,000 Influence"
            },
            "code": "influence 1000",
            "desc": "给玩家增加 1,000 点影响力（Influence）资源，可用于建立前哨站、参与银河议会决议等。",
            "id": "stellaris_cmd_8",
            "syntax_type": "gm_command",
            "framework_required": "Clausewitz Engine (-debug_mode)",
            "source": "https://stellaris.paradoxwikis.com/Console_commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "ui-overhaul-dynamic",
        "title": "UI Overhaul Dynamic",
        "author": "Orrie",
        "category": "界面交互大修 (UI Overhaul)",
        "desc": "重做星球管理、飞船设计器等多个界面，并根据屏幕分辨率自适应调整大小，适合 1080p / 1440p / 4K 等分辨率。",
        "dependencies": [
          "None"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Paradox Interactive\\Stellaris\\mod\\",
        "installSteps": [
          "1. 在 Paradox 启动器中启用；",
          "2. 保持在模组加载列表最底层以获得更高的渲染覆盖优先级。"
        ],
        "nexusUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=1623423360",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 281990,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/281990/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/stellaris-trainer/",
      "version": "2.3.0-v4.4.4+",
      "optionsCount": 25,
      "lastUpdated": "2026-06-26",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限生命 (Selected Unit: Infinite Health)"
            },
            {
              "key": "Num 7",
              "action": "无限护甲 (Selected Unit: Infinite Armor)"
            },
            {
              "key": "Num 8",
              "action": "无限护盾 (Selected Unit: Infinite Shield)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改能量 (Edit Energy)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "Instant Build Megastructures"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "修改食物 (Edit Food)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Rare Crystals"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "修改影响力 (Edit Influence)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 1",
              "action": "瞬间研究 (Instant Research)"
            },
            {
              "key": "Num 2",
              "action": "Instant Construction/Recruit"
            },
            {
              "key": "Num 3",
              "action": "Construction Ship Instant Construction"
            },
            {
              "key": "Num 4",
              "action": "Instant Survey"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Edit Minerals"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Goods"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Alloys"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Edit Trade"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Edit Unity"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Volatile Motes"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Exotic Gases"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Living Metal"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Zro"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Dark Matter"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit Nanites"
            },
            {
              "key": "Alt+Num 8",
              "action": "Edit Minor Artifacts"
            },
            {
              "key": "Alt+Num 9",
              "action": "Edit Astral Threads"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-25",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26940520",
    "steamBuildUpdatedAt": "2026-12-01T08:59:18Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "大版本更新后创意工坊 Mod 常要等作者适配；急着玩可在 Steam 属性「测试版」里切回旧版本。",
      "en": "Big updates often break Workshop mods until authors catch up; roll back via Steam Properties > Betas."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 26940520）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "大版本更新后创意工坊 Mod 常要等作者适配；急着玩可在 Steam 属性「测试版」里切回旧版本。",
    "latestSteamPatch": "Stellaris Dev Diary #443 - Willpower is Out, What’s Next?",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567572695"
  },
  {
    "id": "total-war-warhammer-3",
    "rank": 37,
    "title": "Total War: WARHAMMER III",
    "titles": {
      "en": "Total War: WARHAMMER III",
      "zh-CN": "全面战争：战锤 3",
      "zh-TW": "全面战争：战锤 3",
      "ja": "Total War: WARHAMMER III",
      "ko": "Total War: WARHAMMER III",
      "ru": "Total War: WARHAMMER III",
      "de": "Total War: WARHAMMER III",
      "es": "Total War: WARHAMMER III"
    },
    "aliases": [
      "战锤3",
      "全战战锤"
    ],
    "developer": "Creative Assembly",
    "releaseYear": 2022,
    "genre": "Grand Strategy / RTS",
    "steamRating": "80% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Total War: WARHAMMER III》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Total War: WARHAMMER III does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Total War: WARHAMMER III\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Edit Money (修改金钱)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Movement"
      },
      {
        "key": "Num 3",
        "action": "Restore Army Size"
      },
      {
        "key": "Num 4",
        "action": "Max City Population Surplus"
      },
      {
        "key": "Num .",
        "action": "Max Hordes Population Surplus"
      },
      {
        "key": "Num 5",
        "action": "Max City Control"
      },
      {
        "key": "Num 6",
        "action": "Unlock All Technologies"
      },
      {
        "key": "Num 7",
        "action": "One Turn Technology"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1142710,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1142710/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/total-war-warhammer-iii-trainer/",
      "version": "v1.0-v9.0.x+",
      "optionsCount": 41,
      "lastUpdated": "2026-09-29",
      "platforms": [
        "Steam",
        "Epic Games Store",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限生命 (Infinite Health (In Battle))"
            },
            {
              "key": "Alt+Num 3",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Alt+Num 5",
              "action": "法术瞬间冷却 (Spells Instant Cooldown)"
            },
            {
              "key": "Alt+Num 6",
              "action": "Empty Enemies Ammo"
            },
            {
              "key": "Alt+Num 7",
              "action": "敌人士气清空 (Empty Enemies Morale)"
            },
            {
              "key": "Alt+Num 8",
              "action": "Easy Kill"
            },
            {
              "key": "Alt+Num 9",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Alt+Num 0",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Lords & Heroes: Edit Skill Points"
            },
            {
              "key": "Ctrl+F10",
              "action": "Edit Necromantic Energy"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+F1",
              "action": "修改魂 (Edit Souls)"
            },
            {
              "key": "Ctrl+F3",
              "action": "Edit Raw Materials"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "Lords & Heroes: Infinite Exp"
            },
            {
              "key": "Ctrl+F5",
              "action": "Edit Conclave Influence"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Infinite Movement"
            },
            {
              "key": "Num 3",
              "action": "Restore Army Size"
            },
            {
              "key": "Num 4",
              "action": "Max City Population Surplus"
            },
            {
              "key": "Num .",
              "action": "Max Hordes Population Surplus"
            },
            {
              "key": "Num 5",
              "action": "Max City Control"
            },
            {
              "key": "Num 6",
              "action": "Unlock All Technologies"
            },
            {
              "key": "Num 7",
              "action": "One Turn Technology"
            },
            {
              "key": "Num 8",
              "action": "一回合建造 (One Turn Construction)"
            },
            {
              "key": "Num 9",
              "action": "One Turn Recruit"
            },
            {
              "key": "Num 0",
              "action": "Drain AI Army Size"
            },
            {
              "key": "Alt+Num 2",
              "action": "Max Morale/Leadership"
            },
            {
              "key": "Alt+Num 4",
              "action": "Infinite Wind Of Magic"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Diplomacy Always Succeed"
            },
            {
              "key": "F2",
              "action": "Edit Glory"
            },
            {
              "key": "F3",
              "action": "Edit Skulls"
            },
            {
              "key": "F4",
              "action": "Edit Infections"
            },
            {
              "key": "F5",
              "action": "Edit Devotees"
            },
            {
              "key": "F6",
              "action": "Edit Grimoires"
            },
            {
              "key": "Ctrl+F2",
              "action": "Edit Meat"
            },
            {
              "key": "Ctrl+F4",
              "action": "Edit Armaments"
            },
            {
              "key": "Ctrl+F6",
              "action": "Edit Labours"
            },
            {
              "key": "Ctrl+F7",
              "action": "Edit Blood"
            },
            {
              "key": "Ctrl+F8",
              "action": "Edit Corpse"
            },
            {
              "key": "Ctrl+F9",
              "action": "Edit Manipulation"
            },
            {
              "key": "Ctrl+F11",
              "action": "Edit Extra Sigils"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-23",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26810549",
    "steamBuildUpdatedAt": "2026-11-20T12:03:21Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后部分创意工坊 Mod 要等作者适配；可在 Steam 属性「测试版」里选 rollback_1 回到上个版本。",
      "en": "Some Workshop mods need author updates after a patch; pick rollback_1 in Steam Properties > Betas to go back."
    },
    "radarSummary": "风灵月影修改器最后更新于 2026-09-29，早于 Steam 当前版本（2026-11-20，build 26810549），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "更新后部分创意工坊 Mod 要等作者适配；可在 Steam 属性「测试版」里选 rollback_1 回到上个版本。",
    "latestSteamPatch": "Black Friday Sale NOW ON!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849458702690712"
  },
  {
    "id": "total-war-three-kingdoms",
    "rank": 38,
    "title": "Total War: Three Kingdoms",
    "titles": {
      "en": "Total War: Three Kingdoms",
      "zh-CN": "全面战争：三国",
      "zh-TW": "全面战争：三国",
      "ja": "Total War: Three Kingdoms",
      "ko": "Total War: Three Kingdoms",
      "ru": "Total War: Three Kingdoms",
      "de": "Total War: Three Kingdoms",
      "es": "Total War: Three Kingdoms"
    },
    "aliases": [
      "全战三国",
      "三国全战"
    ],
    "developer": "Creative Assembly",
    "releaseYear": 2019,
    "genre": "Historical Strategy",
    "steamRating": "83% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Total War: Three Kingdoms》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Total War: Three Kingdoms does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Total War: Three Kingdoms\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Gold (无限金币)"
      },
      {
        "key": "Num 2",
        "action": "Max Public Order"
      },
      {
        "key": "Num 3",
        "action": "One Turn Reform"
      },
      {
        "key": "Num 4",
        "action": "Infinite Army Movement"
      },
      {
        "key": "Num 5",
        "action": "Restore Army Size To Max"
      },
      {
        "key": "Num 6",
        "action": "Infinite Character Exp"
      },
      {
        "key": "Num 7",
        "action": "Infinite Character Skill Points"
      },
      {
        "key": "PageDown",
        "action": "Reset Skill Points"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 779340,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/779340/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/total-war-three-kingdoms-trainer/",
      "version": "v1.0-v20251030+",
      "optionsCount": 25,
      "lastUpdated": "2025-12-06",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 7",
              "action": "Infinite Character Skill Points"
            },
            {
              "key": "PageDown",
              "action": "Reset Skill Points"
            },
            {
              "key": "Num 8",
              "action": "技能无冷却 (Skills No Cooldown)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "无敌模式 (God Mode (In Battle))"
            },
            {
              "key": "Ctrl+Num –",
              "action": "敌人士气清空 (Empty Enemies Morale)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限金币 (Infinite Gold)"
            },
            {
              "key": "Num .",
              "action": "Drain AI Factions Gold"
            },
            {
              "key": "Alt+Num 1",
              "action": "金币倍率 (Gold Multiplier)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 6",
              "action": "Infinite Character Exp"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Max Public Order"
            },
            {
              "key": "Num 3",
              "action": "One Turn Reform"
            },
            {
              "key": "Num 4",
              "action": "Infinite Army Movement"
            },
            {
              "key": "Num 5",
              "action": "Restore Army Size To Max"
            },
            {
              "key": "Num 9",
              "action": "AI Factions Can’t Move"
            },
            {
              "key": "Num 0",
              "action": "Drain AI Factions Army Size"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Max Military Supplies"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Max Town Population"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Max Town Reserves"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Max Faction Specialisation"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Negotiation Always Succeed"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "一回合建造 (One Turn Construction)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "无限箭矢 (Infinite Arrows)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Freeze Year/Character Age"
            },
            {
              "key": "Ctrl+Num .",
              "action": "Max Character Satisfaction"
            },
            {
              "key": "Ctrl+Num +",
              "action": "Max Army Morale"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-31",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "25370317",
    "steamBuildUpdatedAt": "2026-09-17T14:04:42Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "风灵月影修改器最后更新于 2025-12-06，早于 Steam 当前版本（2026-09-17，build 25370317），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "修改器早于当前游戏版本时，部分功能可能失效；用之前先备份存档，等修改器更新后再用更稳妥。",
    "latestSteamPatch": "Black Friday Sale NOW ON!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849458702690723"
  },
  {
    "id": "dragons-dogma-2",
    "rank": 39,
    "title": "Dragon's Dogma 2",
    "titles": {
      "en": "Dragon's Dogma 2",
      "zh-CN": "龙之信条 2",
      "zh-TW": "龙之信条 2",
      "ja": "Dragon's Dogma 2",
      "ko": "Dragon's Dogma 2",
      "ru": "Dragon's Dogma 2",
      "de": "Dragon's Dogma 2",
      "es": "Dragon's Dogma 2"
    },
    "aliases": [
      "龙之信条2"
    ],
    "developer": "Capcom",
    "releaseYear": 2024,
    "genre": "Action RPG",
    "steamRating": "61% Mixed",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dragon's Dogma 2》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dragon's Dogma 2 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dragon's Dogma 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Clear Loss Gauge"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Edit Max Encumbrance (修改最大负重)"
      },
      {
        "key": "Num 5",
        "action": "Edit Gold (修改金币)"
      },
      {
        "key": "Num 6",
        "action": "Edit Rift Crystals"
      },
      {
        "key": "Num 7",
        "action": "Freeze Daytime (冻结时间)"
      },
      {
        "key": "Num 8",
        "action": "Daytime +1 Hour (时间 +1 小时)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2054970,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2054970/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dragons-dogma-2-trainer/",
      "version": "v1.0-v20261103+",
      "optionsCount": 36,
      "lastUpdated": "2026-11-10",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "修改基础最大生命 (Edit Base Max Health)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "修改基础最大耐力 (Edit Base Max Stamina)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "修改基础防御 (Edit Base Defense)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "修改基础魔法防御 (Edit Base Magick Defense)"
            },
            {
              "key": "Alt+Num 6",
              "action": "修改基础最大生命 (Edit Base Max Health)"
            },
            {
              "key": "Alt+Num 7",
              "action": "修改基础最大耐力 (Edit Base Max Stamina)"
            },
            {
              "key": "Alt+Num 9",
              "action": "修改基础防御 (Edit Base Defense)"
            },
            {
              "key": "Alt+Num .",
              "action": "修改基础魔法防御 (Edit Base Magick Defense)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "修改金币 (Edit Gold)"
            },
            {
              "key": "Num 6",
              "action": "Edit Rift Crystals"
            },
            {
              "key": "Ctrl+Num *",
              "action": "修改点选物品数量 (Edit Clicked Item Amount)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改等级 (Edit Level)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "修改经验 (Edit Experience)"
            },
            {
              "key": "Alt+Num 1",
              "action": "修改等级 (Edit Level)"
            },
            {
              "key": "Alt+Num 2",
              "action": "修改经验 (Edit Experience)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Num 8",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Num 9",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            },
            {
              "key": "Num 0",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Clear Loss Gauge"
            },
            {
              "key": "Num 4",
              "action": "修改最大负重 (Edit Max Encumbrance)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Total DCP"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Current Vocation DCP"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit All Vocation DCP"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "修改基础力量 (Edit Base Strength)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "修改基础魔力 (Edit Base Magick)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "修改基础击倒力 (Edit Base Knockdown Power)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Total DCP"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Current Vocation DCP"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit All Vocation DCP"
            },
            {
              "key": "Alt+Num 8",
              "action": "修改基础力量 (Edit Base Strength)"
            },
            {
              "key": "Alt+Num 0",
              "action": "修改基础魔力 (Edit Base Magick)"
            },
            {
              "key": "Alt+Num +",
              "action": "修改基础击倒力 (Edit Base Knockdown Power)"
            },
            {
              "key": "Alt+Num –",
              "action": "修改最大负重 (Edit Max Encumbrance)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-17",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "26256634",
    "steamBuildUpdatedAt": "2026-11-03T23:59:39Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "REFramework",
      "url": "https://github.com/praydog/REFramework"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后 REFramework 常要跟着修，先别急着进，等它出新版（Nightly）、Mod 也更新后再玩。",
      "en": "Game updates often break REFramework; wait for a new (nightly) REFramework build and updated mods before playing."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-11-03（build 26256634），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后 REFramework 常要跟着修，先别急着进，等它出新版（Nightly）、Mod 也更新后再玩。",
    "latestSteamPatch": "Winter calls in Dragon's Dogma 2: Dark Arisen",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567576918"
  },
  {
    "id": "armored-core-6",
    "rank": 40,
    "title": "Armored Core VI: Fires of Rubicon",
    "titles": {
      "en": "Armored Core VI: Fires of Rubicon",
      "zh-CN": "装甲核心 6：境界天火",
      "zh-TW": "装甲核心 6：境界天火",
      "ja": "Armored Core VI: Fires of Rubicon",
      "ko": "Armored Core VI: Fires of Rubicon",
      "ru": "Armored Core VI: Fires of Rubicon",
      "de": "Armored Core VI: Fires of Rubicon",
      "es": "Armored Core VI: Fires of Rubicon"
    },
    "aliases": [
      "装甲核心6"
    ],
    "developer": "FromSoftware",
    "releaseYear": 2023,
    "genre": "Mecha Action",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Armored Core VI: Fires of Rubicon》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Armored Core VI: Fires of Rubicon does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Armored Core VI: Fires of Rubicon\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite AP (无限行动点 (AP))"
      },
      {
        "key": "Num 2",
        "action": "Infinite Energy (无限能量)"
      },
      {
        "key": "Num 3",
        "action": "No ACS Overload"
      },
      {
        "key": "Num 4",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 5",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 6",
        "action": "Instant Weapon Cooldown (武器瞬间冷却)"
      },
      {
        "key": "Num 7",
        "action": "Instant Scan Cooldown/Instant Reload"
      },
      {
        "key": "Num 8",
        "action": "Infinite Repair Kits"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1888160,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1888160/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/armored-core-vi-fires-of-rubicon-trainer/",
      "version": "v1.0-v1.05+",
      "optionsCount": 17,
      "lastUpdated": "2023-12-24",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 2",
              "action": "无限能量 (Infinite Energy)"
            },
            {
              "key": "Num 4",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 5",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 6",
              "action": "武器瞬间冷却 (Instant Weapon Cooldown)"
            },
            {
              "key": "Num 7",
              "action": "Instant Scan Cooldown/Instant Reload"
            },
            {
              "key": "Num 9",
              "action": "Make Enemies ACS Overload"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Alt+Num 2",
              "action": "Freeze Mission Timer"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限行动点 (AP) (Infinite AP)"
            },
            {
              "key": "Num 3",
              "action": "No ACS Overload"
            },
            {
              "key": "Num 8",
              "action": "Infinite Repair Kits"
            },
            {
              "key": "Alt+Num 1",
              "action": "Instant Weapon Charge"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit COAM"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Infinite OST CHIPS"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-22",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "21034069",
    "steamBuildUpdatedAt": "2025-12-16T07:03:12Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "ModEngine2",
      "url": "https://github.com/soulsmods/ModEngine2"
    },
    "radarAdvice": {
      "zh-CN": "带 Easy Anti-Cheat 反作弊：联机模式别用 Mod/修改器，以免被封号。",
      "en": "Uses Easy Anti-Cheat: don't use mods or trainers in online play, or you risk a ban."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-12-16（build 21034069），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "带 Easy Anti-Cheat 反作弊：联机模式别用 Mod/修改器，以免被封号。",
    "latestSteamPatch": "Release Note for 2025/12/16",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1818752592134841"
  },
  {
    "id": "ghost-of-tsushima",
    "rank": 41,
    "title": "Ghost of Tsushima DIRECTOR'S CUT",
    "titles": {
      "en": "Ghost of Tsushima DIRECTOR'S CUT",
      "zh-CN": "对马岛之魂：导演剪辑版",
      "zh-TW": "对马岛之魂：导演剪辑版",
      "ja": "Ghost of Tsushima DIRECTOR'S CUT",
      "ko": "Ghost of Tsushima DIRECTOR'S CUT",
      "ru": "Ghost of Tsushima DIRECTOR'S CUT",
      "de": "Ghost of Tsushima DIRECTOR'S CUT",
      "es": "Ghost of Tsushima DIRECTOR'S CUT"
    },
    "aliases": [
      "对马岛",
      "对马岛之魂"
    ],
    "developer": "Sucker Punch / Nixxes",
    "releaseYear": 2024,
    "genre": "Open World Samurai Action",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Ghost of Tsushima DIRECTOR'S CUT》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Ghost of Tsushima DIRECTOR'S CUT does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Ghost of Tsushima DIRECTOR'S CUT\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Resolve"
      },
      {
        "key": "Num 3",
        "action": "Max Ghost Stance Gauge"
      },
      {
        "key": "Num 4",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Arrows (Half Bow/Longbow) (无限箭矢)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Darts (Blowgun)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Throwables (无限投掷物)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Incendiary Oil (Way Of The Flame)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2215430,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/ghost-of-tsushima-trainer/",
      "version": "v1.0+",
      "optionsCount": 33,
      "lastUpdated": "2024-05-19",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 4",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无限技能点 (Infinite Skill Points (Technique Points))"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "修改最大生命 (Edit Max Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 9",
              "action": "修改金币 (Edit Gold)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "无限经验 (Infinite Exp (Legend))"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 5",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "传送到保存坐标 (Teleport To Saved Location)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Infinite Resolve"
            },
            {
              "key": "Num 3",
              "action": "Max Ghost Stance Gauge"
            },
            {
              "key": "Num 5",
              "action": "无限箭矢 (Infinite Arrows (Half Bow/Longbow))"
            },
            {
              "key": "Num 6",
              "action": "Infinite Darts (Blowgun)"
            },
            {
              "key": "Num 7",
              "action": "无限投掷物 (Infinite Throwables)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Incendiary Oil (Way Of The Flame)"
            },
            {
              "key": "Num 9",
              "action": "Easy Break Guard"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Fast Unlock Stances"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Supplies"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Flowers"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Predator Hides"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Bamboo"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Yew Wood"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Wax Wood"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit Iron"
            },
            {
              "key": "Alt+Num 8",
              "action": "Edit Steel"
            },
            {
              "key": "Alt+Num 0",
              "action": "Edit Linen"
            },
            {
              "key": "Alt+Num .",
              "action": "Edit Leather"
            },
            {
              "key": "Alt+Num +",
              "action": "Edit Silk"
            },
            {
              "key": "Alt+Num –",
              "action": "Edit Ghost Flowers"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-21",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26564530",
    "steamBuildUpdatedAt": "2026-12-03T16:01:15Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 在 2026-12-03 推送了新版本（build 26564530）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Ghost of Tsushima Director's Cut Patch 9 Release Notes",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567573691"
  },
  {
    "id": "god-of-war",
    "rank": 42,
    "title": "God of War",
    "titles": {
      "en": "God of War",
      "zh-CN": "战神 4",
      "zh-TW": "战神 4",
      "ja": "God of War",
      "ko": "God of War",
      "ru": "God of War",
      "de": "God of War",
      "es": "God of War"
    },
    "aliases": [
      "战神4",
      "战神"
    ],
    "developer": "Santa Monica Studio",
    "releaseYear": 2022,
    "genre": "Action-Adventure",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《God of War》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "God of War does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "God of War\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Rage (无限怒气)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Arrow (无限箭矢)"
      },
      {
        "key": "Num 5",
        "action": "Skills Instant Cooldown (技能瞬间冷却)"
      },
      {
        "key": "Num 6",
        "action": "Ignore Crafting/Upgrade Requirements"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Num 8",
        "action": "One Hit Stun (一击眩晕)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1593500,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/god-of-war-trainer-2022/",
      "version": "v1.0-v1.0.2+",
      "optionsCount": 15,
      "lastUpdated": "2022-01-22",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限怒气 (Infinite Rage)"
            },
            {
              "key": "Num 5",
              "action": "技能瞬间冷却 (Skills Instant Cooldown)"
            },
            {
              "key": "Num 9",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num 0",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num .",
              "action": "防御倍率 (Defense Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "Ignore Crafting/Upgrade Requirements"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "修改经验 (Edit XP)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "经验倍率 (XP Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限箭矢 (Infinite Arrow)"
            },
            {
              "key": "Num 8",
              "action": "一击眩晕 (One Hit Stun)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit Hacksilver"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Hacksilver Multiplier"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-20",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "11168363",
    "steamBuildUpdatedAt": "2023-05-22T17:15:18Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-05-22（build 11168363），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "God of War (2018) Available for Up To 60% off!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/6250522009517172772"
  },
  {
    "id": "spiderman-remastered",
    "rank": 43,
    "title": "Marvel's Spider-Man Remastered",
    "titles": {
      "en": "Marvel's Spider-Man Remastered",
      "zh-CN": "漫威蜘蛛侠：重制版",
      "zh-TW": "漫威蜘蛛侠：重制版",
      "ja": "Marvel's Spider-Man Remastered",
      "ko": "Marvel's Spider-Man Remastered",
      "ru": "Marvel's Spider-Man Remastered",
      "de": "Marvel's Spider-Man Remastered",
      "es": "Marvel's Spider-Man Remastered"
    },
    "aliases": [
      "漫威蜘蛛侠",
      "蜘蛛侠"
    ],
    "developer": "Insomniac Games",
    "releaseYear": 2022,
    "genre": "Superhero Open World",
    "steamRating": "96% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Marvel's Spider-Man Remastered》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Marvel's Spider-Man Remastered does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Marvel's Spider-Man Remastered\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Edit Max Health (修改最大生命)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Focus (无限专注)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Gadgets Ammo"
      },
      {
        "key": "Num 6",
        "action": "Suit Power Instant Cooldown"
      },
      {
        "key": "Num 7",
        "action": "Infinite Suit Power Duration"
      },
      {
        "key": "Num 8",
        "action": "Infinite Scan Duration"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1817070,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/marvels-spider-man-remastered-trainers/",
      "version": "v1.812-v2.616+",
      "optionsCount": 30,
      "lastUpdated": "2023-06-22",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Num 4",
              "action": "无限专注 (Infinite Focus)"
            },
            {
              "key": "Num 5",
              "action": "Infinite Gadgets Ammo"
            },
            {
              "key": "Num 6",
              "action": "Suit Power Instant Cooldown"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限技能点 (Infinite Skill Points)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 8",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite XP)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "经验倍率 (XP Multiplier)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Max Challenge Score"
            },
            {
              "key": "Alt+Num 9",
              "action": "传送到标记点 (Teleport To Waypoint)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "冻结挑战计时器 (Freeze Challenge Timer)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 7",
              "action": "保存坐标 (Save Location)"
            },
            {
              "key": "Alt+Num 8",
              "action": "传送 (Teleport)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "Infinite Suit Power Duration"
            },
            {
              "key": "Num 8",
              "action": "Infinite Scan Duration"
            },
            {
              "key": "Num 9",
              "action": "最大连击 (Max Combo)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Easy Complete Benchmark Challenges"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Research Tokens"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Landmark Tokens"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Base Tokens"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Crime Tokens"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Challenge Tokens"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Backpack Tokens"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-19",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "23986256",
    "steamBuildUpdatedAt": "2026-07-08T09:10:12Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Overstrike",
      "url": "https://github.com/Tkachov/Overstrike"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后先做 toc 重置：删掉 toc 和 toc.BAK，校验游戏文件，再用 Overstrike 重装 Mod。",
      "en": "After an update, reset toc: delete toc and toc.BAK, verify game files, then reinstall mods with Overstrike."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-07-08（build 23986256），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后先做 toc 重置：删掉 toc 和 toc.BAK，校验游戏文件，再用 Overstrike 重装 Mod。",
    "latestSteamPatch": "Improved DualSense Edge support for Marvel's Spider-Man Remastered",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165580047"
  },
  {
    "id": "horizon-zero-dawn",
    "rank": 44,
    "title": "Horizon Zero Dawn",
    "titles": {
      "en": "Horizon Zero Dawn",
      "zh-CN": "地平线：零之曙光",
      "zh-TW": "地平线：零之曙光",
      "ja": "Horizon Zero Dawn",
      "ko": "Horizon Zero Dawn",
      "ru": "Horizon Zero Dawn",
      "de": "Horizon Zero Dawn",
      "es": "Horizon Zero Dawn"
    },
    "aliases": [
      "地平线零之曙光"
    ],
    "developer": "Guerrilla Games",
    "releaseYear": 2020,
    "genre": "Post-Apocalyptic Action RPG",
    "steamRating": "87% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Horizon Zero Dawn》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Horizon Zero Dawn does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Horizon Zero Dawn\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num +",
        "action": "Infinite Concentration"
      },
      {
        "key": "Num 2",
        "action": "Full Medicine Pouch"
      },
      {
        "key": "Num 3",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 4",
        "action": "Instant Charge Weapon"
      },
      {
        "key": "Num 5",
        "action": "Infinite Ammo/Arrow (无限弹药/箭矢)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Shards"
      },
      {
        "key": "Num 7",
        "action": "Infinite Resources (无限资源)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1151640,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1151640/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/horizon-zero-dawn-complete-edition-trainer/",
      "version": "v1.0-v1.08+",
      "optionsCount": 28,
      "lastUpdated": "2020-11-25",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 5",
              "action": "无限弹药/箭矢 (Infinite Ammo/Arrow)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "修改技能点 (Edit Skill Points)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 7",
              "action": "无限资源 (Infinite Resources)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Potion/Consumables"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Ignore Purchase Requirements"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Resource Capacity"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Freeze Trial Mission Timer"
            },
            {
              "key": "Ctrl+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num –",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num +",
              "action": "Infinite Concentration"
            },
            {
              "key": "Num 2",
              "action": "Full Medicine Pouch"
            },
            {
              "key": "Num 4",
              "action": "Instant Charge Weapon"
            },
            {
              "key": "Num 6",
              "action": "Infinite Shards"
            },
            {
              "key": "Num 9",
              "action": "Infinite Traps"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "增益无限持续 (Infinite BUFF Duration)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Weapon Capacity"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Outfit Capacity"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Modification Capacity"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-03",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "8040161",
    "steamBuildUpdatedAt": "2022-01-26T10:02:24Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2022-01-26（build 8040161），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Horizon Forbidden West Complete Edition out now on PC!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5686430301718251854"
  },
  {
    "id": "days-gone",
    "rank": 45,
    "title": "Days Gone",
    "titles": {
      "en": "Days Gone",
      "zh-CN": "往日不再",
      "zh-TW": "往日不再",
      "ja": "Days Gone",
      "ko": "Days Gone",
      "ru": "Days Gone",
      "de": "Days Gone",
      "es": "Days Gone"
    },
    "aliases": [],
    "developer": "Bend Studio",
    "releaseYear": 2021,
    "genre": "Zombie Open World",
    "steamRating": "92% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Days Gone》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Days Gone does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Days Gone\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Focus (无限专注)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 6",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 7",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 8",
        "action": "No Recoil (无后坐力)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1259420,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1259420/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/days-gone-trainer-20210518/",
      "version": "v1.0-v20250425+",
      "optionsCount": 34,
      "lastUpdated": "2025-04-26",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "无限专注 (Infinite Focus)"
            },
            {
              "key": "Num 5",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 6",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 7",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 8",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Alt+Num 1",
              "action": "无限生命 (Bike: Infinite Health)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无限武器耐久 (Infinite Weapon Durability)"
            },
            {
              "key": "Alt+Num 5",
              "action": "Infinite Weapon Mods Durability"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "无限技能点 (Infinite Skill Points)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 2",
              "action": "无限燃料 (Bike: Infinite Fuel)"
            },
            {
              "key": "Alt+Num 7",
              "action": "解锁全部制作配方 (Unlock All Crafting Recipes)"
            },
            {
              "key": "Alt+Num 8",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限信用点 (Infinite Credits)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "信用点倍率 (Credits Multiplier)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "无限信用点 (Challenge Mode: Infinite Credits)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 5",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "最高分 (Challenge Mode: Max Score)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "Challenge Mode: Max Rep Level"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Alt+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Alt+Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "冻结计时器 (Challenge Mode: Freeze Timer)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 9",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Bike: Infinite Nitrous"
            },
            {
              "key": "Alt+Num 6",
              "action": "Infinite Scraps"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Max Trust"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Trust Multiplier"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-20",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "19221447",
    "steamBuildUpdatedAt": "2025-07-21T19:21:03Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-07-21（build 19221447），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Days Gone Beta Branch Option",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1813674388912015"
  },
  {
    "id": "death-stranding",
    "rank": 46,
    "title": "Death Stranding Director's Cut",
    "titles": {
      "en": "Death Stranding Director's Cut",
      "zh-CN": "死亡搁浅：导演剪辑版",
      "zh-TW": "死亡搁浅：导演剪辑版",
      "ja": "Death Stranding Director's Cut",
      "ko": "Death Stranding Director's Cut",
      "ru": "Death Stranding Director's Cut",
      "de": "Death Stranding Director's Cut",
      "es": "Death Stranding Director's Cut"
    },
    "aliases": [
      "死亡搁浅"
    ],
    "developer": "Kojima Productions",
    "releaseYear": 2022,
    "genre": "Open World Sci-Fi",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Death Stranding Director's Cut》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Death Stranding Director's Cut does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Death Stranding Director's Cut\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Max Consciousness"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "No Fatigue (No Max Stamina Drop)"
      },
      {
        "key": "Num 5",
        "action": "Zero BB Stress"
      },
      {
        "key": "Num 6",
        "action": "Edit Carrying Weight Capacity"
      },
      {
        "key": "Num 7",
        "action": "Infinite Ammo/Infinite Item Usage (无限弹药/物品无限使用)"
      },
      {
        "key": "Num 8",
        "action": "Max Equipment Durability (装备耐久满值)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1850570,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/death-stranding-trainer/",
      "version": "Store v1.0+",
      "optionsCount": 26,
      "lastUpdated": "2022-05-11",
      "platforms": [
        "Steam",
        "Epic Games Store"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "No Fatigue (No Max Stamina Drop)"
            },
            {
              "key": "Num 7",
              "action": "无限弹药/物品无限使用 (Infinite Ammo/Infinite Item Usage)"
            },
            {
              "key": "Num 8",
              "action": "装备耐久满值 (Max Equipment Durability)"
            },
            {
              "key": "Num 9",
              "action": "Max Carrying Item Durability"
            },
            {
              "key": "Num 0",
              "action": "Max Container Durability"
            },
            {
              "key": "Alt+Num 6",
              "action": "Stealth Mode/Enemy Won’t Attack"
            },
            {
              "key": "Alt+Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Alt+Num 8",
              "action": "Max Vehicle Durability"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Max Material Storage Capacity"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Max Building Durability"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "Edit Carrying Weight Capacity"
            },
            {
              "key": "Alt+Num 4",
              "action": "Ignore Weight/No Shifting Weight"
            },
            {
              "key": "Alt+Num 9",
              "action": "Easy Building & Upgrade"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限材料 (Infinite Materials)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Chiral Crystals"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Max Consciousness"
            },
            {
              "key": "Num 5",
              "action": "Zero BB Stress"
            },
            {
              "key": "Num .",
              "action": "Retain Balance/Won’t Fall"
            },
            {
              "key": "Alt+Num 1",
              "action": "Invulnerable/Ignore Hits"
            },
            {
              "key": "Alt+Num 2",
              "action": "Infinite Equipment Battery"
            },
            {
              "key": "Alt+Num 3",
              "action": "Infinite Vehicle Battery"
            },
            {
              "key": "Alt+Num 5",
              "action": "Infinite Urine"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Infinite Chiral Bandwidth"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-18",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "13300582",
    "steamBuildUpdatedAt": "2024-01-29T10:48:49Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2024-01-29（build 13300582），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "6: MCM COMICCON LONDON: COSPLAY SPOTLIGHT FEATURE",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567576716"
  },
  {
    "id": "detroit-become-human",
    "rank": 47,
    "title": "Detroit: Become Human",
    "titles": {
      "en": "Detroit: Become Human",
      "zh-CN": "底特律：化身为人",
      "zh-TW": "底特律：化身为人",
      "ja": "Detroit: Become Human",
      "ko": "Detroit: Become Human",
      "ru": "Detroit: Become Human",
      "de": "Detroit: Become Human",
      "es": "Detroit: Become Human"
    },
    "aliases": [
      "底特律变人"
    ],
    "developer": "Quantic Dream",
    "releaseYear": 2020,
    "genre": "Interactive Story",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Detroit: Become Human》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Detroit: Become Human does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1222140,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222140/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-04",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "12158144",
    "steamBuildUpdatedAt": "2023-09-28T07:41:26Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-09-28（build 12158144），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Nominate us for the Labor of Love Steam Award!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1784506359154638"
  },
  {
    "id": "kingdom-come-deliverance",
    "rank": 48,
    "title": "Kingdom Come: Deliverance",
    "titles": {
      "en": "Kingdom Come: Deliverance",
      "zh-CN": "天国：拯救",
      "zh-TW": "天国：拯救",
      "ja": "Kingdom Come: Deliverance",
      "ko": "Kingdom Come: Deliverance",
      "ru": "Kingdom Come: Deliverance",
      "de": "Kingdom Come: Deliverance",
      "es": "Kingdom Come: Deliverance"
    },
    "aliases": [
      "天国拯救"
    ],
    "developer": "Warhorse Studios",
    "releaseYear": 2018,
    "genre": "Realistic Medieval RPG",
    "steamRating": "83% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "Steam 启动项中加入 -devmode。进游戏按 ~ 键呼出控制台；搭配 Nexus 上的 Cheat 模组，就可以直接在控制台里输入生成物品、传送、改金钱等作弊指令。",
      "en": "Add -devmode to the Steam launch options. In-game, press ~ to open the console; combined with the 'Cheat' mod on Nexus Mods, you can type console commands directly to spawn items, teleport, change money, and more."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "开启弓箭射击准星显示",
          "en": "Show Bow Reticle"
        },
        "command": "wh_pl_showfirecursor 1",
        "desc": "在屏幕上显示射箭准星点（原版默认未显示）。",
        "source": "https://www.pcgamingwiki.com/wiki/Kingdom_Come:_Deliverance"
      },
      {
        "name": {
          "zh-CN": "关闭动态模糊",
          "en": "Disable Motion Blur"
        },
        "command": "r_motionblur = 0",
        "desc": "关闭动态模糊效果，画面更清晰。",
        "source": "https://www.pcgamingwiki.com/wiki/Kingdom_Come:_Deliverance"
      },
      {
        "name": {
          "zh-CN": "增加 100,000 格罗申银币 (需装CheatMod)",
          "en": "Add 100k Money"
        },
        "command": "cheat_add_money amount:100000",
        "desc": "给玩家增加 100,000 格罗申，需先安装 Cheat（CheatMod）模组。",
        "source": "https://www.nexusmods.com/kingdomcomedeliverance/mods/106"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Kingdom Come: Deliverance\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Energy (无限能量)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Nourishment"
      },
      {
        "key": "Num 5",
        "action": "Items Don’t Decrease (物品不减少)"
      },
      {
        "key": "Num 6",
        "action": "Zero Weight (零重量)"
      },
      {
        "key": "Num 7",
        "action": "Max Item Condition/Freshness"
      },
      {
        "key": "Num 8",
        "action": "Super Speed (超级速度)"
      }
    ],
    "consoleCategories": [
      {
        "category": "控制台指令 (Console Commands)",
        "commands": [
          {
            "name": {
              "zh-CN": "开启弓箭射击准星显示",
              "en": "Show Bow Reticle"
            },
            "code": "wh_pl_showfirecursor 1",
            "desc": "在屏幕上显示射箭准星点（原版默认未显示）。",
            "id": "kingdom-come-deliverance_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Cheat Mod (-devmode)",
            "source": "https://www.pcgamingwiki.com/wiki/Kingdom_Come:_Deliverance"
          },
          {
            "name": {
              "zh-CN": "关闭动态模糊",
              "en": "Disable Motion Blur"
            },
            "code": "r_motionblur = 0",
            "desc": "关闭动态模糊效果，画面更清晰。",
            "id": "kingdom-come-deliverance_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Cheat Mod (-devmode)",
            "source": "https://www.pcgamingwiki.com/wiki/Kingdom_Come:_Deliverance"
          },
          {
            "name": {
              "zh-CN": "增加 100,000 格罗申银币 (需装CheatMod)",
              "en": "Add 100k Money"
            },
            "code": "cheat_add_money amount:100000",
            "desc": "给玩家增加 100,000 格罗申，需先安装 Cheat（CheatMod）模组。",
            "id": "kingdom-come-deliverance_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Cheat Mod (-devmode)",
            "source": "https://www.nexusmods.com/kingdomcomedeliverance/mods/106"
          },
          {
            "name": {
              "zh-CN": "免保存药剂随时存档 (需装CheatMod)",
              "en": "Save Anywhere"
            },
            "code": "cheat_save",
            "desc": "可在游戏允许存档的场合随时使用 F5 快速存档，无需消耗存档用的 Saviour Schnapps 酒；需先安装 Cheat（CheatMod）模组。",
            "id": "kingdom-come-deliverance_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Cheat Mod (-devmode)",
            "source": "https://www.nexusmods.com/kingdomcomedeliverance/mods/106"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "unlimited-saving",
        "title": "Unlimited Saving",
        "author": "EddieShoe and Biosmanager",
        "category": "便民大修 (QoL)",
        "desc": "允许在游戏原本允许存档的场合随时存档，无需消耗存档用的 Saviour Schnapps 酒；游戏强制不能存档的节点仍无法存档。",
        "dependencies": [
          "None"
        ],
        "installPath": "Kingdom Come Deliverance\\Mods\\UnlimitedSaving\\",
        "installSteps": [
          "1. 将 UnlimitedSaving 文件夹放入游戏根目录 Mods 文件夹；",
          "2. 正常进入游戏即可生效。"
        ],
        "nexusUrl": "https://www.nexusmods.com/kingdomcomedeliverance/mods/1",
        "version": "3.0",
        "downloads": "1.8M",
        "endorsements": "38.7K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 379430,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/379430/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/kingdom-come-deliverance-trainer/",
      "version": "v1.2-v1.9.2+",
      "optionsCount": 16,
      "lastUpdated": "2019-07-18",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限能量 (Infinite Energy)"
            },
            {
              "key": "Num 0",
              "action": "Drain Enemies’ Stamina"
            },
            {
              "key": "Num .",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "物品不减少 (Items Don’t Decrease)"
            },
            {
              "key": "Num 6",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Num 7",
              "action": "Max Item Condition/Freshness"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限金钱 (Infinite Money)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite XP)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无限天赋点 (Infinite Perk Points)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "声望满值 (Max Reputation)"
            },
            {
              "key": "F1/F2/F3/F4",
              "action": "2/4/8/16x XP"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Nourishment"
            },
            {
              "key": "Num 9",
              "action": "No Injuries"
            },
            {
              "key": "Home",
              "action": "Disable All"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-22",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "22623230",
    "steamBuildUpdatedAt": "2026-04-14T15:01:15Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-04-14（build 22623230），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Experience the music of Kingdom Come: Deliverance II.",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656386437"
  },
  {
    "id": "mount-and-blade-warband",
    "rank": 49,
    "title": "Mount & Blade: Warband",
    "titles": {
      "en": "Mount & Blade: Warband",
      "zh-CN": "骑马与砍杀：战团",
      "zh-TW": "骑马与砍杀：战团",
      "ja": "Mount & Blade: Warband",
      "ko": "Mount & Blade: Warband",
      "ru": "Mount & Blade: Warband",
      "de": "Mount & Blade: Warband",
      "es": "Mount & Blade: Warband"
    },
    "aliases": [
      "战团",
      "骑砍战团",
      "骑马与砍杀战团"
    ],
    "developer": "TaleWorlds",
    "releaseYear": 2010,
    "genre": "Action RPG Strategy",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Mount & Blade: Warband》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Mount & Blade: Warband does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Mount & Blade: Warband\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 48700,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/48700/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-06",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "23983102",
    "steamBuildUpdatedAt": "2026-07-02T11:33:58Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-07-02（build 23983102），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Viking Conquest 2.072",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1836506165567784"
  },
  {
    "id": "stalker-shadow-of-chernobyl",
    "rank": 50,
    "title": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
    "titles": {
      "en": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "zh-CN": "潜行者：切尔诺贝利的阴影",
      "zh-TW": "潜行者：切尔诺贝利的阴影",
      "ja": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "ko": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "ru": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "de": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
      "es": "S.T.A.L.K.E.R.: Shadow of Chernobyl"
    },
    "aliases": [],
    "developer": "GSC Game World",
    "releaseYear": 2007,
    "genre": "Post-Apocalyptic FPS RPG",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《S.T.A.L.K.E.R.: Shadow of Chernobyl》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "S.T.A.L.K.E.R.: Shadow of Chernobyl does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "S.T.A.L.K.E.R.: Shadow of Chernobyl\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 4500,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/4500/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-25",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "11567845",
    "steamBuildUpdatedAt": "2023-06-27T10:12:10Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-06-27（build 11567845），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "S.T.A.L.K.E.R.: Shadow of Chornobyl Enhanced Edition is now on Steam!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1799817379622830"
  },
  {
    "id": "metro-exodus",
    "rank": 51,
    "title": "Metro Exodus",
    "titles": {
      "en": "Metro Exodus",
      "zh-CN": "地铁：离去",
      "zh-TW": "地铁：离去",
      "ja": "Metro Exodus",
      "ko": "Metro Exodus",
      "ru": "Metro Exodus",
      "de": "Metro Exodus",
      "es": "Metro Exodus"
    },
    "aliases": [],
    "developer": "4A Games",
    "releaseYear": 2019,
    "genre": "Atmospheric Story FPS",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Metro Exodus》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Metro Exodus does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Metro Exodus\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 3",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Weapons No Overheat (武器不过热)"
      },
      {
        "key": "Num 5",
        "action": "Max Gas Mask Timer"
      },
      {
        "key": "Num 6",
        "action": "Max Filter Timer"
      },
      {
        "key": "Num 7",
        "action": "Infinite Medkits"
      },
      {
        "key": "Num 8",
        "action": "Infinite Throwables (无限投掷物)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 412020,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/412020/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/metro-exodus-trainer/",
      "version": "Original/Enhanced Edition v1.0-v2.0+",
      "optionsCount": 10,
      "lastUpdated": "2021-05-09",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 3",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 5",
              "action": "Max Gas Mask Timer"
            },
            {
              "key": "Num 6",
              "action": "Max Filter Timer"
            },
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "武器不过热 (Weapons No Overheat)"
            },
            {
              "key": "Num 7",
              "action": "Infinite Medkits"
            },
            {
              "key": "Num 8",
              "action": "无限投掷物 (Infinite Throwables)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-26",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "6544595",
    "steamBuildUpdatedAt": "2021-04-15T08:03:41Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2021-04-15（build 6544595），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "METRO 2039 - Pre-order Now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846018067944326"
  },
  {
    "id": "control",
    "rank": 52,
    "title": "Control Ultimate Edition",
    "titles": {
      "en": "Control Ultimate Edition",
      "zh-CN": "控制：终极版",
      "zh-TW": "控制：终极版",
      "ja": "Control Ultimate Edition",
      "ko": "Control Ultimate Edition",
      "ru": "Control Ultimate Edition",
      "de": "Control Ultimate Edition",
      "es": "Control Ultimate Edition"
    },
    "aliases": [],
    "developer": "Remedy Entertainment",
    "releaseYear": 2020,
    "genre": "Supernatural Action-Adventure",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Control Ultimate Edition》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Control Ultimate Edition does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Control Ultimate Edition\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Energy (无限能量)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo/No Reload (无限弹药/无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Edit Money (修改金钱)"
      },
      {
        "key": "Num 5",
        "action": "Edit Skill Points (修改技能点)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Materials (无限材料)"
      },
      {
        "key": "Num 7",
        "action": "Super Speed (超级速度)"
      },
      {
        "key": "Num 8",
        "action": "Slow Motion (慢动作)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 870780,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/870780/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/control-trainer/",
      "version": "Store v1.0-v1.12+",
      "optionsCount": 12,
      "lastUpdated": "2020-08-28",
      "platforms": [
        "Steam",
        "Epic Games Store"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限能量 (Infinite Energy)"
            },
            {
              "key": "Num 3",
              "action": "无限弹药/无需换弹 (Infinite Ammo/No Reload)"
            },
            {
              "key": "Num 5",
              "action": "修改技能点 (Edit Skill Points)"
            },
            {
              "key": "Num 9",
              "action": "One Hit Destroy Shield"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Num 6",
              "action": "无限材料 (Infinite Materials)"
            },
            {
              "key": "Num .",
              "action": "No Crafting/Upgrading Requirements"
            },
            {
              "key": "Num +",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 8",
              "action": "慢动作 (Slow Motion)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-21",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "21225456",
    "steamBuildUpdatedAt": "2025-12-18T09:44:09Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Loose Files Loader",
      "url": "https://www.nexusmods.com/control/mods/11"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-12-18（build 21225456），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "CONTROL Resonant Is Out Now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846018067929793"
  },
  {
    "id": "alan-wake-2",
    "rank": 53,
    "title": "Alan Wake 2",
    "titles": {
      "en": "Alan Wake 2",
      "zh-CN": "心灵杀手 2",
      "zh-TW": "心灵杀手 2",
      "ja": "Alan Wake 2",
      "ko": "Alan Wake 2",
      "ru": "Alan Wake 2",
      "de": "Alan Wake 2",
      "es": "Alan Wake 2"
    },
    "aliases": [],
    "developer": "Remedy Entertainment",
    "releaseYear": 2023,
    "genre": "Survival Horror",
    "steamRating": "89% Metacritic",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Alan Wake 2》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Alan Wake 2 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Alan Wake 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 3",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Flashlight Energy"
      },
      {
        "key": "Num 5",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 6",
        "action": "Rapid Fire (快速射击)"
      },
      {
        "key": "Num 7",
        "action": "Instant Reload"
      },
      {
        "key": "Num 8",
        "action": "No Recoil (无后坐力)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 0,
    "headerImage": "",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/alan-wake-2-trainer/",
      "version": "v1.0.12-v1.1.1+",
      "optionsCount": 39,
      "lastUpdated": "2024-08-11",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 3",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 4",
              "action": "Infinite Flashlight Energy"
            },
            {
              "key": "Num 5",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 7",
              "action": "Instant Reload"
            },
            {
              "key": "Num 8",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+Num 2",
              "action": "无限治疗物品 (Infinite Healing Items)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 4",
              "action": "修改选中物品数量 (Edit Selected Item Amount)"
            },
            {
              "key": "Alt+Num 5",
              "action": "物品不减少 (Items Won’t Decrease)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Alt+Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "F10",
              "action": "Tourist Map"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Manuscript Fragments"
            },
            {
              "key": "Alt+Num 3",
              "action": "Infinite Battery Packs"
            },
            {
              "key": "F1",
              "action": "Wellness Retreat"
            },
            {
              "key": "F2",
              "action": "God Rays"
            },
            {
              "key": "F3",
              "action": "Wheels Within Wheels"
            },
            {
              "key": "F4",
              "action": "Roulette"
            },
            {
              "key": "F5",
              "action": "Personal Space"
            },
            {
              "key": "F6",
              "action": "Sunny Skies"
            },
            {
              "key": "F7",
              "action": "Full Stop"
            },
            {
              "key": "F8",
              "action": "Paint The Town"
            },
            {
              "key": "F9",
              "action": "Goes Around"
            },
            {
              "key": "F11",
              "action": "Magic Pocket"
            },
            {
              "key": "F12",
              "action": "电量 (Battery)"
            },
            {
              "key": "Shift+F1",
              "action": "Torchbearer"
            },
            {
              "key": "Shift+F2",
              "action": "ER"
            },
            {
              "key": "Shift+F3",
              "action": "Prescription"
            },
            {
              "key": "Shift+F4",
              "action": "It’s Personal"
            },
            {
              "key": "Shift+F5",
              "action": "Never There"
            },
            {
              "key": "Shift+F6",
              "action": "Turning Tables"
            },
            {
              "key": "Shift+F7",
              "action": "Main Attraction"
            },
            {
              "key": "Shift+F8",
              "action": "In The Headlights"
            },
            {
              "key": "Shift+F9",
              "action": "Lucky Strike"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-17",
    "heatTier": "cyan"
  },
  {
    "id": "doom-eternal",
    "rank": 54,
    "title": "DOOM Eternal",
    "titles": {
      "en": "DOOM Eternal",
      "zh-CN": "毁灭战士：永恒",
      "zh-TW": "毁灭战士：永恒",
      "ja": "DOOM Eternal",
      "ko": "DOOM Eternal",
      "ru": "DOOM Eternal",
      "de": "DOOM Eternal",
      "es": "DOOM Eternal"
    },
    "aliases": [],
    "developer": "id Software",
    "releaseYear": 2020,
    "genre": "Fast-Paced FPS",
    "steamRating": "91% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《DOOM Eternal》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "DOOM Eternal does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "DOOM Eternal\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Shield (无限护盾)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Rune Energy"
      },
      {
        "key": "Num 4",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 5",
        "action": "Grenades No Cooldown (手雷无冷却)"
      },
      {
        "key": "Num 6",
        "action": "Rapid Fire (快速射击)"
      },
      {
        "key": "Num 7",
        "action": "Super Speed (超级速度)"
      },
      {
        "key": "Num 8",
        "action": "Slow Motion (慢动作)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 782330,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/doom-eternal-trainer/",
      "version": "v1.0-v6.66+",
      "optionsCount": 20,
      "lastUpdated": "2021-10-29",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限护盾 (Infinite Shield)"
            },
            {
              "key": "Num 3",
              "action": "Infinite Rune Energy"
            },
            {
              "key": "Num 4",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 5",
              "action": "手雷无冷却 (Grenades No Cooldown)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Alt+Num 2",
              "action": "Infinite Crucible Energy"
            },
            {
              "key": "Alt+Num 3",
              "action": "Infinite Sentinel Hammer Energy"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "Edit Weapon Points"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Praetor Suit Points"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Num 9",
              "action": "无限跳跃 (Infinite Jumps)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Num 8",
              "action": "慢动作 (Slow Motion)"
            },
            {
              "key": "Num +",
              "action": "Infinite Dash"
            },
            {
              "key": "Num –",
              "action": "Infinite Blood Punch"
            },
            {
              "key": "Alt+Num 1",
              "action": "Infinite Radiation Protection"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Infinite Extra Lives"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Mastery Tokens"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Sentinel Batteries"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-14",
    "heatTier": "cyan",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "25216728",
    "steamBuildUpdatedAt": "2026-09-17T15:08:34Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "风灵月影修改器最后更新于 2021-10-29，早于 Steam 当前版本（2026-09-17，build 25216728），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "修改器早于当前游戏版本时，部分功能可能失效；用之前先备份存档，等修改器更新后再用更稳妥。",
    "latestSteamPatch": "PC Mods Update",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1807332909579930"
  },
  {
    "id": "borderlands-3",
    "rank": 55,
    "title": "Borderlands 3",
    "titles": {
      "en": "Borderlands 3",
      "zh-CN": "无主之地 3",
      "zh-TW": "无主之地 3",
      "ja": "Borderlands 3",
      "ko": "Borderlands 3",
      "ru": "Borderlands 3",
      "de": "Borderlands 3",
      "es": "Borderlands 3"
    },
    "aliases": [],
    "developer": "Gearbox Software",
    "releaseYear": 2019,
    "genre": "Looter Shooter",
    "steamRating": "85% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Borderlands 3》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Borderlands 3 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Borderlands 3\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Shield (无限护盾)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 4",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Grenades (无限手雷)"
      },
      {
        "key": "Num 6",
        "action": "Action Skills No Cooldown"
      },
      {
        "key": "Num 7",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 8",
        "action": "No Recoil (无后坐力)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 397540,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/397540/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/borderlands-3-trainer-1768400688/",
      "version": "v1.0-v1.0.16+",
      "optionsCount": 33,
      "lastUpdated": "2021-04-10",
      "platforms": [
        "Epic Games Store",
        "Steam"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限护盾 (Infinite Shield)"
            },
            {
              "key": "Num 3",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 4",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 5",
              "action": "无限手雷 (Infinite Grenades)"
            },
            {
              "key": "Num 6",
              "action": "Action Skills No Cooldown"
            },
            {
              "key": "Num 7",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 8",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Learn Skills Without Skill Points"
            },
            {
              "key": "Alt+Num 8",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Alt+Num 0",
              "action": "Enemy Drop Item Level Set To Player Level"
            },
            {
              "key": "F8",
              "action": "伤害倍率 (Damage Multiplier (Player To Enemies))"
            },
            {
              "key": "F9",
              "action": "伤害倍率 (Damage Multiplier (Enemies To Player))"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "Battle Suit Infinite Fuel"
            },
            {
              "key": "Alt+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Golden Key"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Inventory Size"
            },
            {
              "key": "Alt+Num 9",
              "action": "Open Golden Chest Without Golden Keys"
            },
            {
              "key": "F6",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            },
            {
              "key": "F7",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 9",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "武器不过热 (Weapons No Overheat)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Vehicles Infinite Boost"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "慢动作 (Slow Motion)"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Eridium"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Guardian Tokens"
            },
            {
              "key": "Alt+Num 6",
              "action": "Max Drop Rate"
            },
            {
              "key": "Alt+Num 7",
              "action": "High Legendary Drop Rate"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-06",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "15245523",
    "steamBuildUpdatedAt": "2024-08-08T16:00:22Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "B3HM",
      "url": "https://www.nexusmods.com/borderlands3/mods/244"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2024-08-08（build 15245523），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Black Friday Deals on the Best of 2K.*",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110443073"
  },
  {
    "id": "borderlands-2",
    "rank": 56,
    "title": "Borderlands 2",
    "titles": {
      "en": "Borderlands 2",
      "zh-CN": "无主之地 2",
      "zh-TW": "无主之地 2",
      "ja": "Borderlands 2",
      "ko": "Borderlands 2",
      "ru": "Borderlands 2",
      "de": "Borderlands 2",
      "es": "Borderlands 2"
    },
    "aliases": [],
    "developer": "Gearbox Software",
    "releaseYear": 2012,
    "genre": "Looter Shooter",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Borderlands 2》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Borderlands 2 does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Borderlands 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 49520,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/49520/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-24",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "9218157",
    "steamBuildUpdatedAt": "2022-08-04T22:23:57Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "OpenBLCMM",
      "url": "https://github.com/BLCM/OpenBLCMM"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2022-08-04（build 9218157），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Black Friday Deals on the Best of 2K.*",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110443068"
  },
  {
    "id": "bioshock-infinite",
    "rank": 57,
    "title": "BioShock Infinite",
    "titles": {
      "en": "BioShock Infinite",
      "zh-CN": "生化奇兵：无限",
      "zh-TW": "生化奇兵：无限",
      "ja": "BioShock Infinite",
      "ko": "BioShock Infinite",
      "ru": "BioShock Infinite",
      "de": "BioShock Infinite",
      "es": "BioShock Infinite"
    },
    "aliases": [],
    "developer": "Irrational Games",
    "releaseYear": 2013,
    "genre": "Story FPS",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《BioShock Infinite》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "BioShock Infinite does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 8870,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/8870/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-08",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10404041",
    "steamBuildUpdatedAt": "2023-02-09T00:21:02Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-02-09（build 10404041），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Cozy Up with 2K: The Autumn Sale is Live on Steam! Save Big Through Oct 8.*",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1845383656383072"
  },
  {
    "id": "dishonored-2",
    "rank": 58,
    "title": "Dishonored 2",
    "titles": {
      "en": "Dishonored 2",
      "zh-CN": "羞辱 2",
      "zh-TW": "羞辱 2",
      "ja": "Dishonored 2",
      "ko": "Dishonored 2",
      "ru": "Dishonored 2",
      "de": "Dishonored 2",
      "es": "Dishonored 2"
    },
    "aliases": [],
    "developer": "Arkane Studios",
    "releaseYear": 2016,
    "genre": "Immersive Sim Stealth Action",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dishonored 2》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dishonored 2 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dishonored 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite MP (无限魔法值 (MP))"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Consumables (无限消耗品)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 6",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 7",
        "action": "Super Speed (超级速度)"
      },
      {
        "key": "Num 8",
        "action": "Super Jump (超级跳跃)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 403640,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/403640/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dishonored-2-trainer/",
      "version": "v1.74-v1.77.9",
      "optionsCount": 15,
      "lastUpdated": "2020-05-13",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限魔法值 (MP) (Infinite MP)"
            },
            {
              "key": "Num 3",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 5",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 6",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 9",
              "action": "无坠落伤害 (No Fall Damage)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限消耗品 (Infinite Consumables)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限金币 (Infinite Gold)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无限卢恩 (Infinite Runes)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "金币倍率 (Gold Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "超级速度 (Super Speed)"
            },
            {
              "key": "Num 8",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "Infinite Traits"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Infinite Whale Bones"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-16",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "17576867",
    "steamBuildUpdatedAt": "2025-03-18T15:00:51Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-03-18（build 17576867），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Free Content for Dishonored 2 & Death of the Outsider!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/3244179105161288005"
  },
  {
    "id": "prey",
    "rank": 59,
    "title": "Prey",
    "titles": {
      "en": "Prey",
      "zh-CN": "掠食",
      "zh-TW": "掠食",
      "ja": "Prey",
      "ko": "Prey",
      "ru": "Prey",
      "de": "Prey",
      "es": "Prey"
    },
    "aliases": [],
    "developer": "Arkane Studios",
    "releaseYear": 2017,
    "genre": "Sci-Fi Immersive Sim",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Prey》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Prey does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Prey\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Suit Integrity"
      },
      {
        "key": "Num 3",
        "action": "Infinite PSI"
      },
      {
        "key": "Num 4",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Item/Ammo/Etc."
      },
      {
        "key": "Num 6",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 7",
        "action": "Freeze Hacking Timer"
      },
      {
        "key": "Num 8",
        "action": "Super Speed (超级速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 480490,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/480490/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/prey-trainer/",
      "version": "v1.0-v20200723+",
      "optionsCount": 10,
      "lastUpdated": "2021-01-10",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 4",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 5",
              "action": "Infinite Item/Ammo/Etc."
            },
            {
              "key": "Num 6",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "Freeze Hacking Timer"
            },
            {
              "key": "Num 8",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "Infinite Suit Integrity"
            },
            {
              "key": "Num 3",
              "action": "Infinite PSI"
            },
            {
              "key": "Num 9",
              "action": "慢动作 (Slow Motion)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-20",
    "heatTier": "cyan",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "5297220",
    "steamBuildUpdatedAt": "2020-07-23T14:00:32Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2020-07-23（build 5297220），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Prey: Mooncrash – Typhon Hunter Available Now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/2416641943191178150"
  },
  {
    "id": "hitman-3",
    "rank": 60,
    "title": "HITMAN World of Assassination",
    "titles": {
      "en": "HITMAN World of Assassination",
      "zh-CN": "杀手：暗杀世界",
      "zh-TW": "杀手：暗杀世界",
      "ja": "HITMAN World of Assassination",
      "ko": "HITMAN World of Assassination",
      "ru": "HITMAN World of Assassination",
      "de": "HITMAN World of Assassination",
      "es": "HITMAN World of Assassination"
    },
    "aliases": [],
    "developer": "IO Interactive",
    "releaseYear": 2021,
    "genre": "Stealth Action",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《HITMAN World of Assassination》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "HITMAN World of Assassination does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "HITMAN World of Assassination\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 3",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 5",
        "action": "No Recoil (无后坐力)"
      },
      {
        "key": "Num 6",
        "action": "Rapid Fire (快速射击)"
      },
      {
        "key": "Num 7",
        "action": "Jam Enemies Weapon"
      },
      {
        "key": "Num 8",
        "action": "Super Speed (超级速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1659040,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1659040/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/hitman-3-trainer/",
      "version": "v3.x+",
      "optionsCount": 13,
      "lastUpdated": "2026-11-07",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 3",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 4",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 5",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 7",
              "action": "Jam Enemies Weapon"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "隐身模式 (Stealth Mode (Invisible To Enemies))"
            },
            {
              "key": "Num +",
              "action": "隐身模式 (Stealth Mode (Invisible To Cameras))"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Num 9",
              "action": "慢动作 (Slow Motion)"
            },
            {
              "key": "Num –",
              "action": "Freelancer Mode: Edit Merces"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-16",
    "heatTier": "cyan",
    "compatibilityStatus": "red",
    "radarReason": "recent-update-hooks",
    "radarStatusText": "🔴 刚更新 · Simple Mod Framework 可能要等适配，先别更新",
    "steamBuildId": "26758069",
    "steamBuildUpdatedAt": "2026-11-26T10:05:20Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Simple Mod Framework",
      "url": "https://github.com/atampy25/simple-mod-framework"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后 SMF 和 Mod SDK 往往要出新版才能用，先别部署 Mod，等两者都更新后再部署。",
      "en": "Game updates usually break SMF and the Mod SDK; wait for new releases of both before redeploying mods."
    },
    "radarSummary": "Steam 在 2026-11-26 推送了新版本（build 26758069）。Simple Mod Framework 按游戏 exe 的具体版本挂钩，这次更新后可能要等作者发新版才能用。",
    "radarRiskTitle": "🚨 刚更新 · Simple Mod Framework 可能要等适配",
    "radarRiskDesc": "游戏更新后 SMF 和 Mod SDK 往往要出新版才能用，先别部署 Mod，等两者都更新后再部署。",
    "latestSteamPatch": "Play The Mission & Get a Reward in 007 First Light!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852988913",
    "emergencyAlert": {
      "zh-CN": "《杀手：暗杀世界》Steam 于 2026-11-26 更新，Simple Mod Framework 可能要等作者发新版，先别更新",
      "en": "HITMAN World of Assassination was updated on Steam on 2026-11-26. Simple Mod Framework may need a new release to work with this update, so hold off on updating."
    }
  },
  {
    "id": "ac-odyssey",
    "rank": 61,
    "title": "Assassin's Creed Odyssey",
    "titles": {
      "en": "Assassin's Creed Odyssey",
      "zh-CN": "刺客信条：奥德赛",
      "zh-TW": "刺客信条：奥德赛",
      "ja": "Assassin's Creed Odyssey",
      "ko": "Assassin's Creed Odyssey",
      "ru": "Assassin's Creed Odyssey",
      "de": "Assassin's Creed Odyssey",
      "es": "Assassin's Creed Odyssey"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2018,
    "genre": "Open World RPG",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Assassin's Creed Odyssey》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Assassin's Creed Odyssey does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Assassin's Creed Odyssey\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "PageUp",
        "action": "God Mode/Ignore Hit (无敌模式/无视攻击)"
      },
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Adrenaline Bars"
      },
      {
        "key": "Num 3",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 4",
        "action": "Skills No Cooldown (技能无冷却)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Skill Duration (技能无限持续)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Arrows (无限箭矢)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Ship Power & Acceleration"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 812140,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/812140/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/assassins-creed-odyssey-trainer-2/",
      "version": "v1.0.2-v1.5.4+",
      "optionsCount": 28,
      "lastUpdated": "2020-11-28",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "PageUp",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hit)"
            },
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "Infinite Adrenaline Bars"
            },
            {
              "key": "Num 3",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 4",
              "action": "技能无冷却 (Skills No Cooldown)"
            },
            {
              "key": "Num 5",
              "action": "技能无限持续 (Infinite Skill Duration)"
            },
            {
              "key": "Num 9",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Alt+Num 0",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num .",
              "action": "无限生命 (Ship: Infinite Health)"
            },
            {
              "key": "Num +",
              "action": "Ship: Attacks No Cooldown"
            },
            {
              "key": "Num –",
              "action": "一击必杀 (Ship: One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限技能点 (Infinite Skill Points)"
            },
            {
              "key": "Ctrl+PageUp",
              "action": "Conquest Battle: Drop 50% Athenian HP"
            },
            {
              "key": "Ctrl+PageDown",
              "action": "Conquest Battle: Drop 50% Spartan HP"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "无限金钱 (Infinite Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无限资源 (Infinite Resources)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "无限经验 (Infinite XP)"
            },
            {
              "key": "Alt+Num 3",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "冻结时间 (Freeze Daytime)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限箭矢 (Infinite Arrows)"
            },
            {
              "key": "Num 7",
              "action": "Infinite Ship Power & Acceleration"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Clear Bounties"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Super Revelation Range"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Unlock All Engravings"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Zero Nation Power"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-04",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "17083392",
    "steamBuildUpdatedAt": "2025-02-04T14:00:22Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Forger patch manager",
      "url": "https://www.nexusmods.com/assassinscreedodyssey/mods/42"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-02-04（build 17083392），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "AC Black Flag Resynced out now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1837955055363115"
  },
  {
    "id": "ac-valhalla",
    "rank": 62,
    "title": "Assassin's Creed Valhalla",
    "titles": {
      "en": "Assassin's Creed Valhalla",
      "zh-CN": "刺客信条：英灵殿",
      "zh-TW": "刺客信条：英灵殿",
      "ja": "Assassin's Creed Valhalla",
      "ko": "Assassin's Creed Valhalla",
      "ru": "Assassin's Creed Valhalla",
      "de": "Assassin's Creed Valhalla",
      "es": "Assassin's Creed Valhalla"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2020,
    "genre": "Viking Open World RPG",
    "steamRating": "83% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Assassin's Creed Valhalla》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Assassin's Creed Valhalla does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Assassin's Creed Valhalla\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hit (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num .",
        "action": "Infinite Adrenaline (无限肾上腺素)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 5",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Arrow (无限箭矢)"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2208920,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/assassins-creed-valhalla-trainer-1670681753/",
      "version": "v1.0.2-v1.7.x+",
      "optionsCount": 20,
      "lastUpdated": "2022-12-10",
      "platforms": [
        "Steam",
        "Ubisoft",
        "Epic Games Store"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hit)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num .",
              "action": "无限肾上腺素 (Infinite Adrenaline)"
            },
            {
              "key": "Num 4",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 5",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 9",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num 0",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "无限技能点 (Infinite Skill Points)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "Infinite Silver & Resources"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无限制作材料 (Infinite Crafting Materials)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无需装备升级材料 (No Equipment Upgrade Requirement)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Infinite Mastery Points"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "传送到标记点 (Teleport To Waypoint)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限箭矢 (Infinite Arrow)"
            },
            {
              "key": "Num 8",
              "action": "一击眩晕 (One Hit Stun)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-08",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26142239",
    "steamBuildUpdatedAt": "2026-11-05T13:57:12Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Forger patch manager",
      "url": "https://www.nexusmods.com/assassinscreedodyssey/mods/42"
    },
    "radarAdvice": null,
    "radarSummary": "风灵月影修改器最后更新于 2022-12-10，早于 Steam 当前版本（2026-11-05，build 26142239），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "修改器早于当前游戏版本时，部分功能可能失效；用之前先备份存档，等修改器更新后再用更稳妥。",
    "latestSteamPatch": "Assassin’s Creed Valhalla - Title Update 1.8.0 - The Most Requested Update!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643341476"
  },
  {
    "id": "ac-origins",
    "rank": 63,
    "title": "Assassin's Creed Origins",
    "titles": {
      "en": "Assassin's Creed Origins",
      "zh-CN": "刺客信条：起源",
      "zh-TW": "刺客信条：起源",
      "ja": "Assassin's Creed Origins",
      "ko": "Assassin's Creed Origins",
      "ru": "Assassin's Creed Origins",
      "de": "Assassin's Creed Origins",
      "es": "Assassin's Creed Origins"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2017,
    "genre": "Ancient Egypt Action RPG",
    "steamRating": "86% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Assassin's Creed Origins》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Assassin's Creed Origins does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Adrenaline (无限肾上腺素)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Adrenaline Effect Duration"
      },
      {
        "key": "Num 4",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Exp (无限经验)"
      },
      {
        "key": "Num 6",
        "action": "Exp Multiplier (经验倍率)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Skill Points (无限技能点)"
      },
      {
        "key": "Num 8",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 582160,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/582160/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/assassins-creed-origins-trainer/",
      "version": "v1.02-v1.60+",
      "optionsCount": 18,
      "lastUpdated": "2024-01-29",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限肾上腺素 (Infinite Adrenaline)"
            },
            {
              "key": "Num 3",
              "action": "Infinite Adrenaline Effect Duration"
            },
            {
              "key": "Num 4",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 7",
              "action": "无限技能点 (Infinite Skill Points)"
            },
            {
              "key": "Num 9",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "修改资源 (Edit Resources)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 5",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Num 6",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "传送到标记点 (Teleport To Waypoint Location)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "无限箭矢 (Infinite Arrow)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Infinite Tools & Weapons"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无限加速 (Racing: Infinite Boost)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Racing: Opponents Can’t Boost"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-20",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "16965472",
    "steamBuildUpdatedAt": "2025-01-14T14:00:25Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-01-14（build 16965472），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "AC Black Flag Resynced out now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1837955055363117"
  },
  {
    "id": "far-cry-5",
    "rank": 64,
    "title": "Far Cry 5",
    "titles": {
      "en": "Far Cry 5",
      "zh-CN": "孤岛惊魂 5",
      "zh-TW": "孤岛惊魂 5",
      "ja": "Far Cry 5",
      "ko": "Far Cry 5",
      "ru": "Far Cry 5",
      "de": "Far Cry 5",
      "es": "Far Cry 5"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2018,
    "genre": "Open World FPS",
    "steamRating": "80% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Far Cry 5》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Far Cry 5 does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Far Cry 5\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 552520,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/552520/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-21",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "18766066",
    "steamBuildUpdatedAt": "2025-07-01T08:34:06Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Far Cry Mod Installer",
      "url": "https://downloads.fcmodding.com/all/mod-installer/"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-07-01（build 18766066），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "FARCRY 5 now 85% off",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1832700592786536"
  },
  {
    "id": "far-cry-6",
    "rank": 65,
    "title": "Far Cry 6",
    "titles": {
      "en": "Far Cry 6",
      "zh-CN": "孤岛惊魂 6",
      "zh-TW": "孤岛惊魂 6",
      "ja": "Far Cry 6",
      "ko": "Far Cry 6",
      "ru": "Far Cry 6",
      "de": "Far Cry 6",
      "es": "Far Cry 6"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2021,
    "genre": "Open World FPS",
    "steamRating": "74% Mostly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Far Cry 6》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Far Cry 6 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Far Cry 6\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Grenades/Throwables"
      },
      {
        "key": "Num 5",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 6",
        "action": "Super Accuracy (超级精准)"
      },
      {
        "key": "Num 7",
        "action": "No Recoil (无后坐力)"
      },
      {
        "key": "Num 8",
        "action": "Suppressor No Overheat"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2369390,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/far-cry-6-trainer/",
      "version": "v1.1.0-v1.7.0+",
      "optionsCount": 38,
      "lastUpdated": "2023-02-18",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 4",
              "action": "Infinite Grenades/Throwables"
            },
            {
              "key": "Num 5",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 6",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Num 7",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Num 9",
              "action": "Supremo No Cooldown"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "无限呼吸 (Infinite Breath (Sniping))"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Infinite Healing Syringes"
            },
            {
              "key": "Alt+Num 1",
              "action": "无限载具生命 (Infinite Vehicle Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 3",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无视建造需求 (Ignore Building Requirements)"
            },
            {
              "key": "Alt+Num 7",
              "action": "无限金钱 (Infinite Money (Yaran Pesos))"
            },
            {
              "key": "Alt+Num 8",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Alt+Num .",
              "action": "无限材料 (Infinite Materials)"
            },
            {
              "key": "Alt+Num +",
              "action": "Infinite Camp Resources"
            },
            {
              "key": "Alt+Num –",
              "action": "Pick Up Items Multiplier"
            },
            {
              "key": "Ctrl+F1",
              "action": "无限现金 (Infinite Cash (DLC 1))"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 0",
              "action": "传送到标记点 (Teleport To Waypoint)"
            },
            {
              "key": "Alt+Num 5",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 6",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 8",
              "action": "Suppressor No Overheat"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Machine Gun No Overheat"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Infinite Auto Turrets"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Fishing Line Won’t Break"
            },
            {
              "key": "Alt+Num 2",
              "action": "One Hit Destroy Vehicles"
            },
            {
              "key": "Alt+Num 9",
              "action": "Infinite Depleted Uranium"
            },
            {
              "key": "Alt+Num 0",
              "action": "Depleted Uranium Multiplier"
            },
            {
              "key": "Ctrl+F2",
              "action": "Infinite Respect (DLC 2)"
            },
            {
              "key": "Ctrl+F3",
              "action": "Infinite Penance (DLC 3)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-09",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "11359732",
    "steamBuildUpdatedAt": "2023-07-27T07:14:53Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Far Cry Mod Installer",
      "url": "https://downloads.fcmodding.com/all/mod-installer/"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-07-27（build 11359732），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Celebrating Ubi40 w/ @MCFixer [STREAM REPLAY]",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1844751498223771"
  },
  {
    "id": "watch-dogs-2",
    "rank": 66,
    "title": "Watch Dogs 2",
    "titles": {
      "en": "Watch Dogs 2",
      "zh-CN": "看门狗 2",
      "zh-TW": "看门狗 2",
      "ja": "Watch Dogs 2",
      "ko": "Watch Dogs 2",
      "ru": "Watch Dogs 2",
      "de": "Watch Dogs 2",
      "es": "Watch Dogs 2"
    },
    "aliases": [],
    "developer": "Ubisoft",
    "releaseYear": 2016,
    "genre": "Hacker Open World",
    "steamRating": "83% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Watch Dogs 2》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Watch Dogs 2 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Watch Dogs 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 3",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Battery (无限电量)"
      },
      {
        "key": "Num 5",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Money (无限金钱)"
      },
      {
        "key": "Num 7",
        "action": "Super Speed (超级速度)"
      },
      {
        "key": "Num 8",
        "action": "Slow Motion (慢动作)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 447040,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/447040/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/watch-dogs-2-trainer/",
      "version": "v1.07-v1.17+",
      "optionsCount": 9,
      "lastUpdated": "2020-07-17",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 3",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 5",
              "action": "隐身模式 (Stealth Mode)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限金钱 (Infinite Money)"
            },
            {
              "key": "Num 9",
              "action": "Money/Follower Multiplier"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限电量 (Infinite Battery)"
            },
            {
              "key": "Num 8",
              "action": "慢动作 (Slow Motion)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-09",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "11638094",
    "steamBuildUpdatedAt": "2023-07-06T09:06:31Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "带 Easy Anti-Cheat 反作弊：联机模式别用 Mod/修改器，以免被封号。",
      "en": "Uses Easy Anti-Cheat: don't use mods or trainers in online play, or you risk a ban."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2023-07-06（build 11638094），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "带 Easy Anti-Cheat 反作弊：联机模式别用 Mod/修改器，以免被封号。",
    "latestSteamPatch": "Achievements Unlocked for Watch Dogs 2",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1790848102593482"
  },
  {
    "id": "no-mans-sky",
    "rank": 67,
    "title": "No Man's Sky",
    "titles": {
      "en": "No Man's Sky",
      "zh-CN": "无人深空",
      "zh-TW": "无人深空",
      "ja": "No Man's Sky",
      "ko": "No Man's Sky",
      "ru": "No Man's Sky",
      "de": "No Man's Sky",
      "es": "No Man's Sky"
    },
    "aliases": [],
    "developer": "Hello Games",
    "releaseYear": 2016,
    "genre": "Space Exploration Survival",
    "steamRating": "82% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《No Man's Sky》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "No Man's Sky does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "No Man's Sky\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Shield (无限护盾)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Jetpack Infinite Energy"
      },
      {
        "key": "Num 5",
        "action": "Multi-Tool No Overheat"
      },
      {
        "key": "Num 6",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Grenades (无限手雷)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Items (无限物品)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 275850,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/no-mans-sky-trainer/",
      "version": "v1.5-v7.x+",
      "optionsCount": 27,
      "lastUpdated": "2026-09-13",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限护盾 (Infinite Shield)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "Jetpack Infinite Energy"
            },
            {
              "key": "Num 6",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 7",
              "action": "无限手雷 (Infinite Grenades)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击摧毁 (Super Damage/One Hit Destroy)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Starship Infinite Health"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Starship Infinite Shield"
            },
            {
              "key": "Alt+Num 1",
              "action": "Launch Thruster Infinite Energy"
            },
            {
              "key": "Alt+Num 2",
              "action": "Pulse Engine Infinite Energy"
            },
            {
              "key": "Alt+Num 3",
              "action": "Hyperdrive Infinite Energy"
            },
            {
              "key": "Alt+Num 5",
              "action": "Life Support Infinite Energy"
            },
            {
              "key": "Alt+Num 6",
              "action": "Hazard Protection Infinite Energy"
            },
            {
              "key": "Alt+Num 7",
              "action": "Multi-Tool Infinite Energy"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 8",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Num 9",
              "action": "No/Minimum Crafting Requirements"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "Multi-Tool No Overheat"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Starship Weapons No Overheat"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Infinite Units"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Add Units"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Open Locks Without Atlas Pass"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Translate All Alien Languages"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Infinite Nanites"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Infinite Quicksilver"
            },
            {
              "key": "Alt+Num 4",
              "action": "Scanner Instant Charge"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-15",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27085133",
    "steamBuildUpdatedAt": "2026-12-02T10:47:23Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "大更新后旧 Mod 常失效：只留已适配新版本的 Mod，其余先停用或移出 MODS 文件夹，等作者更新。",
      "en": "Big updates often break mods: keep only mods updated for the new version and disable the rest until they update."
    },
    "radarSummary": "Steam 在 2026-12-02 推送了新版本（build 27085133）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "大更新后旧 Mod 常失效：只留已适配新版本的 Mod，其余先停用或移出 MODS 文件夹，等作者更新。",
    "latestSteamPatch": "5 Labor of Love nominations without a win. Could our 10th year be the one?",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852981401"
  },
  {
    "id": "astroneer",
    "rank": 68,
    "title": "Astroneer",
    "titles": {
      "en": "Astroneer",
      "zh-CN": "异星探险家",
      "zh-TW": "异星探险家",
      "ja": "Astroneer",
      "ko": "Astroneer",
      "ru": "Astroneer",
      "de": "Astroneer",
      "es": "Astroneer"
    },
    "aliases": [],
    "developer": "System Era Softworks",
    "releaseYear": 2016,
    "genre": "Space Crafting Adventure",
    "steamRating": "92% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Astroneer》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Astroneer does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Backpack Energy"
      },
      {
        "key": "Num 4",
        "action": "Infinite Jet Pack Duration"
      },
      {
        "key": "Num 5",
        "action": "No Crafting Requirement"
      },
      {
        "key": "Num 6",
        "action": "Infinite Bytes"
      },
      {
        "key": "Num 7",
        "action": "Bytes Multiplier"
      },
      {
        "key": "Num 8",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 361420,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/361420/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/astroneer-trainer/",
      "version": "v1.11-v1.19+",
      "optionsCount": 8,
      "lastUpdated": "2021-04-07",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 3",
              "action": "Infinite Backpack Energy"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "No Crafting Requirement"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Jet Pack Duration"
            },
            {
              "key": "Num 6",
              "action": "Infinite Bytes"
            },
            {
              "key": "Num 7",
              "action": "Bytes Multiplier"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-04",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "25599237",
    "steamBuildUpdatedAt": "2026-10-14T16:49:53Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "AstroModLoader Classic",
      "url": "https://github.com/atenfyr/AstroModLoader-Classic"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后，先在 AstroModLoader 里看各 Mod 标注的兼容版本，不匹配的等作者更新。",
      "en": "After an update, check each mod's compatible Astroneer version in AstroModLoader; wait if it doesn't match."
    },
    "radarSummary": "风灵月影修改器最后更新于 2021-04-07，早于 Steam 当前版本（2026-10-14，build 25599237），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "游戏更新后，先在 AstroModLoader 里看各 Mod 标注的兼容版本，不匹配的等作者更新。",
    "latestSteamPatch": "The Anniversary Update Launches December 16th!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460853004268"
  },
  {
    "id": "raft",
    "rank": 69,
    "title": "Raft",
    "titles": {
      "en": "Raft",
      "zh-CN": "木筏求生",
      "zh-TW": "木筏求生",
      "ja": "Raft",
      "ko": "Raft",
      "ru": "Raft",
      "de": "Raft",
      "es": "Raft"
    },
    "aliases": [],
    "developer": "Redbeet Interactive",
    "releaseYear": 2018,
    "genre": "Ocean Survival Crafting",
    "steamRating": "93% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Raft》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Raft does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Raft\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 648800,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/648800/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-14",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "22312909",
    "steamBuildUpdatedAt": "2026-03-12T15:13:21Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Raft Mod Loader (RML)",
      "url": "https://www.raftmodding.com/loader"
    },
    "radarAdvice": {
      "zh-CN": "RML 启动器会自动更新加载器；游戏更新后若 Mod 失效，等 RML 和 Mod 作者适配。",
      "en": "The RML launcher keeps the loader updated; if mods break after a game update, wait for RML and mod updates."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-03-12（build 22312909），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "RML 启动器会自动更新加载器；游戏更新后若 Mod 失效，等 RML 和 Mod 作者适配。",
    "latestSteamPatch": "Raft 1.1.01 Hotfix",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1826992588592889"
  },
  {
    "id": "grounded",
    "rank": 70,
    "title": "Grounded",
    "titles": {
      "en": "Grounded",
      "zh-CN": "禁闭求生",
      "zh-TW": "禁闭求生",
      "ja": "Grounded",
      "ko": "Grounded",
      "ru": "Grounded",
      "de": "Grounded",
      "es": "Grounded"
    },
    "aliases": [],
    "developer": "Obsidian Entertainment",
    "releaseYear": 2022,
    "genre": "Backyard Survival",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Grounded》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Grounded does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Grounded\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Max Shield/Block"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "No Hunger (不会饥饿)"
      },
      {
        "key": "Num 5",
        "action": "No Thirst (不会口渴)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 7",
        "action": "Infinite Analyzer Charges"
      },
      {
        "key": "Num 8",
        "action": "Infinite Items (无限物品)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 962130,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/962130/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/grounded-trainer/",
      "version": "v1.0.5-v1.4.2+",
      "optionsCount": 18,
      "lastUpdated": "2024-05-15",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "Max Shield/Block"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 4",
              "action": "不会饥饿 (No Hunger)"
            },
            {
              "key": "Num 5",
              "action": "不会口渴 (No Thirst)"
            },
            {
              "key": "Num 6",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 9",
              "action": "Infinite Tools Durability"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 8",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无视制作需求 (Ignore Crafting Requirement)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Easy Building/Min. Building Requirement"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Num +",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Num –",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "设置移动速度 (Set Move Speed)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限跳跃 (Infinite Jumps)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "Infinite Analyzer Charges"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit Raw Science"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-02",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "18247588",
    "steamBuildUpdatedAt": "2025-05-12T17:02:33Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-05-12（build 18247588），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Grounded 2 Update: The Toxic Tangle – Available Now!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1822556746169741"
  },
  {
    "id": "green-hell",
    "rank": 71,
    "title": "Green Hell",
    "titles": {
      "en": "Green Hell",
      "zh-CN": "丛林地狱",
      "zh-TW": "丛林地狱",
      "ja": "Green Hell",
      "ko": "Green Hell",
      "ru": "Green Hell",
      "de": "Green Hell",
      "es": "Green Hell"
    },
    "aliases": [],
    "developer": "Creepy Jar",
    "releaseYear": 2019,
    "genre": "Amazon Survival Sim",
    "steamRating": "87% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Green Hell》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Green Hell does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Green Hell\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Energy (无限能量)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Sanity (无限理智)"
      },
      {
        "key": "Num 5",
        "action": "No Thirst (不会口渴)"
      },
      {
        "key": "Num 6",
        "action": "No Dirtiness"
      },
      {
        "key": "Num 7",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Nutrition Fat"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 815370,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/815370/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/green-hell-trainer/",
      "version": "v1.0-v2.0.2+",
      "optionsCount": 15,
      "lastUpdated": "2021-02-05",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 3",
              "action": "无限能量 (Infinite Energy)"
            },
            {
              "key": "Num 4",
              "action": "无限理智 (Infinite Sanity)"
            },
            {
              "key": "Num 5",
              "action": "不会口渴 (No Thirst)"
            },
            {
              "key": "Num 7",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num .",
              "action": "无限物品耐久 (Infinite Item Durability)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "No Building Requirements/Instant Building"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "超级移动速度 (Super Movement Speed)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 6",
              "action": "No Dirtiness"
            },
            {
              "key": "Num 8",
              "action": "Infinite Nutrition Fat"
            },
            {
              "key": "Num 9",
              "action": "Infinite Nutrition Carbo"
            },
            {
              "key": "Num 0",
              "action": "Infinite Nutrition Protein"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-02",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "21698250",
    "steamBuildUpdatedAt": "2026-02-04T09:47:57Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-02-04（build 21698250），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "12 million survivors in Green Hell - Thank you!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1831432155577478"
  },
  {
    "id": "7-days-to-die",
    "rank": 72,
    "title": "7 Days to Die",
    "titles": {
      "en": "7 Days to Die",
      "zh-CN": "七日杀",
      "zh-TW": "七日杀",
      "ja": "7 Days to Die",
      "ko": "7 Days to Die",
      "ru": "7 Days to Die",
      "de": "7 Days to Die",
      "es": "7 Days to Die"
    },
    "aliases": [
      "七日杀"
    ],
    "developer": "The Fun Pimps",
    "releaseYear": 2024,
    "genre": "Voxel Zombie Survival",
    "steamRating": "88% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "F1 键",
    "consoleEnableGuide": {
      "zh-CN": "游戏内随时按下 F1 唤出控制台终端，输入 dm 并回车切换调试模式 (Debug Menu)，输入 cm 切换创造模式 (Creative Menu)。",
      "en": "In-game, press F1 at any time to open the console. Type dm and press Enter to toggle Debug Menu, or type cm to toggle Creative Menu."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "开启调试模式 (Debug Menu)",
          "en": "Debug Mode"
        },
        "command": "dm",
        "desc": "开启/关闭调试菜单，解锁飞行、无敌等开发者调试功能，具体操作见游戏内提示。",
        "source": "https://wiki.7d2d.net/game/commands"
      },
      {
        "name": {
          "zh-CN": "开启创造模式菜单 (Creative Menu)",
          "en": "Creative Menu"
        },
        "command": "cm",
        "desc": "开启/关闭创造模式菜单，可在界面中直接获取游戏内物品。",
        "source": "https://wiki.7d2d.net/game/commands"
      },
      {
        "name": {
          "zh-CN": "角色增加 500,000 经验值",
          "en": "Add 500k XP"
        },
        "command": "giveselfxp 500000",
        "desc": "给玩家角色增加 500,000 点经验值，用于升级技能。",
        "source": "https://wiki.7d2d.net/game/commands"
      },
      {
        "name": {
          "zh-CN": "生成空投补给 (Spawn Airdrop)",
          "en": "Spawn Airdrop"
        },
        "command": "spawnairdrop",
        "desc": "在附近生成一个空投补给包。",
        "source": "https://wiki.7d2d.net/game/commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "7 Days to Die\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Food (无限食物)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Water (无限水)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Ammo/Arrow (无限弹药/箭矢)"
      },
      {
        "key": "Num 7",
        "action": "No Reload (无需换弹)"
      },
      {
        "key": "Num 8",
        "action": "Stable Body Temperature (体温稳定)"
      }
    ],
    "consoleCategories": [
      {
        "category": "调试与创造模式 (Debug & Creative Mode)",
        "commands": [
          {
            "name": {
              "zh-CN": "开启调试模式 (Debug Menu)",
              "en": "Debug Mode"
            },
            "code": "dm",
            "desc": "开启/关闭调试菜单，解锁飞行、无敌等开发者调试功能，具体操作见游戏内提示。",
            "id": "7-days-to-die_cmd_1",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.7d2d.net/game/commands"
          },
          {
            "name": {
              "zh-CN": "开启创造模式菜单 (Creative Menu)",
              "en": "Creative Menu"
            },
            "code": "cm",
            "desc": "开启/关闭创造模式菜单，可在界面中直接获取游戏内物品。",
            "id": "7-days-to-die_cmd_2",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.7d2d.net/game/commands"
          },
          {
            "name": {
              "zh-CN": "角色增加 500,000 经验值",
              "en": "Add 500k XP"
            },
            "code": "giveselfxp 500000",
            "desc": "给玩家角色增加 500,000 点经验值，用于升级技能。",
            "id": "7-days-to-die_cmd_3",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.7d2d.net/game/commands"
          },
          {
            "name": {
              "zh-CN": "生成空投补给 (Spawn Airdrop)",
              "en": "Spawn Airdrop"
            },
            "code": "spawnairdrop",
            "desc": "在附近生成一个空投补给包。",
            "id": "7-days-to-die_cmd_4",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.7d2d.net/game/commands"
          },
          {
            "name": {
              "zh-CN": "杀死所有实体 (Kill All)",
              "en": "Kill All Zombies"
            },
            "code": "killall",
            "desc": "使当前已生成的所有实体（包括丧尸与动物等）死亡，建议先备份存档。",
            "id": "7-days-to-die_cmd_5",
            "syntax_type": "unity_dev",
            "framework_required": "Native Engine Console",
            "source": "https://wiki.7d2d.net/game/commands"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "darkness-falls",
        "title": "Darkness Falls",
        "author": "Khaine",
        "category": "全面拓展 (Total Overhaul)",
        "desc": "大型总览模组，拉长游戏前期节奏：新增 8 个职业（各带 6 个任务）、巨型丧尸 Behemoth、钛金属装备与新枪械等大量内容。",
        "dependencies": [
          "None"
        ],
        "installPath": "7 Days To Die\\Mods\\",
        "installSteps": [
          "1. 将下载的 Mods 文件夹解压放入 7 Days To Die 根目录覆盖；",
          "2. 启动游戏生成专属 Darkness Falls 地图开始游戏。"
        ],
        "nexusUrl": "https://www.nexusmods.com/7daystodie/mods/235",
        "version": "5.0.1",
        "downloads": "154.6K",
        "endorsements": "3.7K",
        "checkedAt": "2026-11-20",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 251570,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/251570/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/7-days-to-die-trainer/",
      "version": "v1.0-v3.x+",
      "optionsCount": 30,
      "lastUpdated": "2026-10-06",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 6",
              "action": "无限弹药/箭矢 (Infinite Ammo/Arrow)"
            },
            {
              "key": "Num 7",
              "action": "无需换弹 (No Reload)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Alt+Num 3",
              "action": "修改技能点 (Edit Skill Points)"
            },
            {
              "key": "Alt+Num 5",
              "action": "超级精准 (Super Accuracy)"
            },
            {
              "key": "Alt+Num 6",
              "action": "无后坐力 (No Recoil)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "无限物品耐久 (Infinite Item Durability)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限食物 (Infinite Food)"
            },
            {
              "key": "Num 5",
              "action": "无限水 (Infinite Water)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Holding Item Amount"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "No Crafting Requirements"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "瞬间制作 (Instant Craft)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 2",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "飞行模式 (Fly Mode)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num .",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "时间流逝速度 (Time Pass Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 8",
              "action": "体温稳定 (Stable Body Temperature)"
            },
            {
              "key": "Num 9",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Alt+Num 4",
              "action": "Enable Creative Menu"
            },
            {
              "key": "Alt+Num 7",
              "action": "快速射击 (Rapid Fire)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Instant Search"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-14",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26309840",
    "steamBuildUpdatedAt": "2026-11-02T17:00:28Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "带 EAC 反作弊，联机别用修改器；大版本更新后先确认 Mod 已适配新版本再加载。",
      "en": "Uses Easy Anti-Cheat: don't use trainers online. After major updates, confirm mods support the new version."
    },
    "radarSummary": "风灵月影修改器最后更新于 2026-10-06，早于 Steam 当前版本（2026-11-02，build 26309840），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "带 EAC 反作弊，联机别用修改器；大版本更新后先确认 Mod 已适配新版本再加载。",
    "latestSteamPatch": "V3.5.0 EXP",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567569583"
  },
  {
    "id": "ark-survival-evolved",
    "rank": 73,
    "title": "ARK: Survival Evolved",
    "titles": {
      "en": "ARK: Survival Evolved",
      "zh-CN": "方舟：生存进化",
      "zh-TW": "方舟：生存进化",
      "ja": "ARK: Survival Evolved",
      "ko": "ARK: Survival Evolved",
      "ru": "ARK: Survival Evolved",
      "de": "ARK: Survival Evolved",
      "es": "ARK: Survival Evolved"
    },
    "aliases": [
      "方舟"
    ],
    "developer": "Studio Wildcard",
    "releaseYear": 2015,
    "genre": "Dinosaur Survival MMO/Single",
    "steamRating": "83% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "Tab 键",
    "consoleEnableGuide": {
      "zh-CN": "单人游戏中按 Tab 键唤出控制台输入框，直接输入具体指令（例如 god、infinitestats）即可生效，单人模式不需要加 cheat 前缀。只有在联机服务器上使用这些指令时，才需要先用 enablecheats 验证管理员身份，并在指令前加上 cheat 或 admincheat。",
      "en": "In single-player, press Tab to open the console input and type a command directly (for example god or infinitestats) to apply it — no cheat prefix is needed in single-player. Only on a multiplayer server do you first need to authenticate with enablecheats and then prefix commands with cheat or admincheat."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "开启创造模式 (GCM)",
          "en": "Creative Mode"
        },
        "command": "cheat gcm",
        "desc": "开启创造模式：解锁全部科技、免材料即时建造、无限负重，并可双击跳跃进入飞行。再次输入可关闭。",
        "source": "https://ark.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "瞄准目标立即完成驯服 (DoTame)",
          "en": "Instant Tame Target"
        },
        "command": "cheat DoTame",
        "desc": "瞄准可驯服的生物后立即完成驯服，效果等同正常驯服；骑乘状态下使用可能导致游戏崩溃。",
        "source": "https://ark.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "飞行模式 / 恢复行走",
          "en": "Fly / Walk"
        },
        "command": "cheat fly",
        "desc": "空中自由航行建家，输入 cheat walk 落地恢复正常。",
        "source": "https://ark.wiki.gg/wiki/Console_commands"
      },
      {
        "name": {
          "zh-CN": "增加 100 万角色与恐龙经验",
          "en": "Add 1,000,000 XP"
        },
        "command": "cheat addexperience 1000000 0 0 0",
        "desc": "给角色增加 1,000,000 点经验值，可用于升级加点。",
        "source": "https://ark.wiki.gg/wiki/Console_commands"
      }
    ],
    "hasMods": true,
    "modInstallPath": "ARK: Survival Evolved\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Max Food (食物满值)"
      },
      {
        "key": "Num 4",
        "action": "Max Water (水满值)"
      },
      {
        "key": "Num 5",
        "action": "Zero Weight (零重量)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Oxygen (无限氧气)"
      },
      {
        "key": "Num 7",
        "action": "No Torpidity"
      },
      {
        "key": "Num 8",
        "action": "Add Experience (增加经验)"
      }
    ],
    "consoleCategories": [
      {
        "category": "创造模式与驯服 (Creative Mode & Taming)",
        "commands": [
          {
            "name": {
              "zh-CN": "开启创造模式 (GCM)",
              "en": "Creative Mode"
            },
            "code": "cheat gcm",
            "desc": "开启创造模式：解锁全部科技、免材料即时建造、无限负重，并可双击跳跃进入飞行。再次输入可关闭。",
            "id": "ark-survival-evolved_cmd_1",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "瞄准目标立即完成驯服 (DoTame)",
              "en": "Instant Tame Target"
            },
            "code": "cheat DoTame",
            "desc": "瞄准可驯服的生物后立即完成驯服，效果等同正常驯服；骑乘状态下使用可能导致游戏崩溃。",
            "id": "ark-survival-evolved_cmd_2",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "飞行模式 / 恢复行走",
              "en": "Fly / Walk"
            },
            "code": "cheat fly",
            "desc": "空中自由航行建家，输入 cheat walk 落地恢复正常。",
            "id": "ark-survival-evolved_cmd_3",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "增加 100 万角色与恐龙经验",
              "en": "Add 1,000,000 XP"
            },
            "code": "cheat addexperience 1000000 0 0 0",
            "desc": "给角色增加 1,000,000 点经验值，可用于升级加点。",
            "id": "ark-survival-evolved_cmd_4",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Console_commands"
          }
        ]
      },
      {
        "category": "泰克武装与装备 (Tek Weapons & Armor)",
        "commands": [
          {
            "name": {
              "zh-CN": "直接获取 1000 块泰克能量元素",
              "en": "Add 1,000 Tek Elements"
            },
            "code": "cheat gfi Element 1000 0 0",
            "desc": "驱动泰克发电机、泰克枪械与泰克装甲的动力来源。",
            "id": "ark-survival-evolved_cmd_5",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Element"
          },
          {
            "name": {
              "zh-CN": "获取整套泰克装甲 (GiveArmorSet)",
              "en": "Give Tek Armor Set"
            },
            "code": "cheat givearmorset Tek 5",
            "desc": "获取并自动装备一整套泰克动力装甲，示例使用品质 5，满配品质上限为 20。",
            "id": "ark-survival-evolved_cmd_6",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/Console_commands"
          },
          {
            "name": {
              "zh-CN": "刷出高品质泰克步枪",
              "en": "Tek Rifle"
            },
            "code": "cheat gfi TekRifle 1 100 0",
            "desc": "远程武器，自带热成像瞄准镜，消耗泰克元素作为弹药。",
            "id": "ark-survival-evolved_cmd_7",
            "syntax_type": "ue_console",
            "framework_required": "Native Engine Console",
            "source": "https://ark.wiki.gg/wiki/GFI_Codes"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "structures-plus",
        "title": "Structures Plus (S+)",
        "author": "orionsun",
        "category": "建筑体验大修 (Building)",
        "desc": "大型建筑优化模组：提供无缝吸附的建筑构件、可隐藏且占用空间更小的电线水管，以及带自动喂养和育雏提示的饲养槽（Nanny）等大量功能。",
        "dependencies": [
          "None"
        ],
        "installPath": "ARK Survival Evolved\\ShooterGame\\Content\\Mods\\",
        "installSteps": [
          "1. 在 Steam 创意工坊订阅或解压放入 Mods 文件夹；",
          "2. 单人游戏创建界面将 S+ 移入活跃模组列表。"
        ],
        "nexusUrl": "https://steamcommunity.com/sharedfiles/filedetails/?id=731604991",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 346110,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/346110/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/ark-survival-evolved-trainer/",
      "version": "v1.0-v318.*",
      "optionsCount": 23,
      "lastUpdated": "2020-11-26",
      "platforms": [],
      "antiCheat": true,
      "offlineOnly": true,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 6",
              "action": "无限氧气 (Infinite Oxygen)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击摧毁 (Super Damage/One Hit Destroy)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Infinite Equipments Durability"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无坠落伤害 (No Fall Damage)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Guns No Reload"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 3",
              "action": "食物满值 (Max Food)"
            },
            {
              "key": "Num 4",
              "action": "水满值 (Max Water)"
            },
            {
              "key": "Num 5",
              "action": "零重量 (Zero Weight)"
            },
            {
              "key": "Num 9",
              "action": "Add 100 Engram Points"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "瞬间制作 (Instant Craft)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "无视制作需求 (Ignore Crafting Requirements)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Items Don’t Spoil"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 8",
              "action": "增加经验 (Add Experience)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "PageUp",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "PageDown",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "No Torpidity"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "体温稳定 (Stable Body Temperature)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Instant Tame"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "One Hit Faint"
            },
            {
              "key": "Ctrl+Num .",
              "action": "Dinos Always Hungry"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-13",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "21291776",
    "steamBuildUpdatedAt": "2025-12-23T16:19:47Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "官方服务器带 BattlEye 反作弊，联机别用修改器。",
      "en": "Official servers use BattlEye anti-cheat; don't use trainers online."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-12-23（build 21291776），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "官方服务器带 BattlEye 反作弊，联机别用修改器。",
    "latestSteamPatch": "ARK Franchise Sale!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1837955055357193"
  },
  {
    "id": "rust-single",
    "rank": 74,
    "title": "Rust",
    "titles": {
      "en": "Rust",
      "zh-CN": "腐蚀 (本地自建服)",
      "zh-TW": "腐蚀 (本地自建服)",
      "ja": "Rust",
      "ko": "Rust",
      "ru": "Rust",
      "de": "Rust",
      "es": "Rust"
    },
    "aliases": [],
    "developer": "Facepunch Studios",
    "releaseYear": 2018,
    "genre": "Survival Shooter",
    "steamRating": "87% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Rust》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Rust does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Rust\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 252490,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/252490/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-29",
    "heatTier": "emerald",
    "compatibilityStatus": "red",
    "radarReason": "recent-update-hooks",
    "radarStatusText": "🔴 刚更新 · Oxide (uMod) 可能要等适配，先别更新",
    "steamBuildId": "27149536",
    "steamBuildUpdatedAt": "2026-12-05T03:29:57Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Oxide (uMod)",
      "url": "https://umod.org/games/rust"
    },
    "radarAdvice": {
      "zh-CN": "游戏带 EAC 反作弊，别用修改器；自建服务器等 Oxide 出兼容版再更新。",
      "en": "Rust uses Easy Anti-Cheat: no trainers. For your own server, wait for a compatible Oxide build before updating."
    },
    "radarSummary": "Steam 在 2026-12-05 推送了新版本（build 27149536）。Oxide (uMod) 按游戏 exe 的具体版本挂钩，这次更新后可能要等作者发新版才能用。",
    "radarRiskTitle": "🚨 刚更新 · Oxide (uMod) 可能要等适配",
    "radarRiskDesc": "游戏带 EAC 反作弊，别用修改器；自建服务器等 Oxide 出兼容版再更新。",
    "latestSteamPatch": "SKIN DEEP",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567574560",
    "emergencyAlert": {
      "zh-CN": "《腐蚀 (本地自建服)》Steam 于 2026-12-05 更新，Oxide (uMod) 可能要等作者发新版，先别更新",
      "en": "Rust was updated on Steam on 2026-12-05. Oxide (uMod) may need a new release to work with this update, so hold off on updating."
    }
  },
  {
    "id": "conan-exiles",
    "rank": 75,
    "title": "Conan Exiles",
    "titles": {
      "en": "Conan Exiles",
      "zh-CN": "流放者柯南",
      "zh-TW": "流放者柯南",
      "ja": "Conan Exiles",
      "ko": "Conan Exiles",
      "ru": "Conan Exiles",
      "de": "Conan Exiles",
      "es": "Conan Exiles"
    },
    "aliases": [],
    "developer": "Funcom",
    "releaseYear": 2018,
    "genre": "Survival Action RPG",
    "steamRating": "78% Mostly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Conan Exiles》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Conan Exiles does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Conan Exiles\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 440900,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/440900/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-07",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "27040835",
    "steamBuildUpdatedAt": "2026-12-01T15:05:22Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "官方服务器带 BattlEye 反作弊，联机别用修改器。",
      "en": "Official servers use BattlEye anti-cheat; don't use trainers online."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 27040835）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "官方服务器带 BattlEye 反作弊，联机别用修改器。",
    "latestSteamPatch": "New in the Bazaar: The City of Sorcerers",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460853003892"
  },
  {
    "id": "medieval-dynasty",
    "rank": 76,
    "title": "Medieval Dynasty",
    "titles": {
      "en": "Medieval Dynasty",
      "zh-CN": "中世纪王朝",
      "zh-TW": "中世纪王朝",
      "ja": "Medieval Dynasty",
      "ko": "Medieval Dynasty",
      "ru": "Medieval Dynasty",
      "de": "Medieval Dynasty",
      "es": "Medieval Dynasty"
    },
    "aliases": [],
    "developer": "Render Cube",
    "releaseYear": 2021,
    "genre": "Medieval Life Sim",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Medieval Dynasty》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Medieval Dynasty does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Food (无限食物)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Water (无限水)"
      },
      {
        "key": "Num 5",
        "action": "Zero Dirtiness"
      },
      {
        "key": "Num 6",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Num 7",
        "action": "Set Item Quantity/Money"
      },
      {
        "key": "Num 8",
        "action": "Zero Weight/Max Weight Limit"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1129580,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1129580/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/medieval-dynasty-trainer/",
      "version": "v1.0-v2.6+",
      "optionsCount": 11,
      "lastUpdated": "2026-06-25",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "无限耐力 (Infinite Stamina)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 3",
              "action": "无限食物 (Infinite Food)"
            },
            {
              "key": "Num 4",
              "action": "无限水 (Infinite Water)"
            },
            {
              "key": "Num 7",
              "action": "Set Item Quantity/Money"
            },
            {
              "key": "Num 8",
              "action": "Zero Weight/Max Weight Limit"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Num 9",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Num 0",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Num .",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 5",
              "action": "Zero Dirtiness"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-11",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26431490",
    "steamBuildUpdatedAt": "2026-11-10T13:56:03Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Medieval Dynasty Mod Loader (MDML)",
      "url": "https://www.nexusmods.com/medievaldynasty/mods/30"
    },
    "radarAdvice": {
      "zh-CN": "游戏更新后，先确认 MDML 已出适配新版本的更新，再加载 Mod。",
      "en": "After a game update, check that MDML has a release for the new game version before loading mods."
    },
    "radarSummary": "风灵月影修改器最后更新于 2026-06-25，早于 Steam 当前版本（2026-11-10，build 26431490），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "游戏更新后，先确认 MDML 已出适配新版本的更新，再加载 Mod。",
    "latestSteamPatch": "The Medieval Festival on Steam is live!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567574224"
  },
  {
    "id": "kenshi",
    "rank": 77,
    "title": "Kenshi",
    "titles": {
      "en": "Kenshi",
      "zh-CN": "剑士",
      "zh-TW": "剑士",
      "ja": "Kenshi",
      "ko": "Kenshi",
      "ru": "Kenshi",
      "de": "Kenshi",
      "es": "Kenshi"
    },
    "aliases": [],
    "developer": "Lo-Fi Games",
    "releaseYear": 2018,
    "genre": "Sandbox Post-Apocalyptic RPG",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Kenshi》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Kenshi does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Kenshi\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 233860,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/233860/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-06",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "13871665",
    "steamBuildUpdatedAt": "2024-04-01T16:47:52Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2024-04-01（build 13871665），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Community Update: 3 Million Copies Sold",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1833334318577664"
  },
  {
    "id": "the-sims-4",
    "rank": 78,
    "title": "The Sims 4",
    "titles": {
      "en": "The Sims 4",
      "zh-CN": "模拟人生 4",
      "zh-TW": "模拟人生 4",
      "ja": "The Sims 4",
      "ko": "The Sims 4",
      "ru": "The Sims 4",
      "de": "The Sims 4",
      "es": "The Sims 4"
    },
    "aliases": [
      "模拟人生4"
    ],
    "developer": "Maxis / EA",
    "releaseYear": 2014,
    "genre": "Life Simulation",
    "steamRating": "87% Very Positive",
    "hasConsole": true,
    "consoleShortcut": "Ctrl + Shift + C 键",
    "consoleEnableGuide": {
      "zh-CN": "游戏内按 Ctrl + Shift + C 打开秘籍输入框，可以直接输入 motherlode（获得 50000 西姆币）、rosebud 或 kaching（各获得 1000 西姆币）等秘籍。如果要用 Shift + 点击 物体或角色触发的秘籍（比如改变心情、传送角色），则需要先输入 testingcheats true 并回车启用。",
      "en": "In-game, press Ctrl + Shift + C to open the cheat box. Cheats like motherlode (50,000 Simoleons) or rosebud/kaching (1,000 Simoleons each) can be typed directly. For cheats triggered by Shift-clicking an object or Sim (such as changing a Sim's mood or teleporting them), you need to type testingcheats true and press Enter first."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "超级秘籍主开关 (必先输入)",
          "en": "Enable Testing Cheats"
        },
        "command": "testingcheats true",
        "desc": "解锁 Shift + 点击市民的全部隐藏调试动作菜单",
        "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
      },
      {
        "name": {
          "zh-CN": "所有市民需求瞬间满绿",
          "en": "Fill All Commodities"
        },
        "command": "sims.fill_all_commodities",
        "desc": "将选中市民的饥饿、膀胱、精力、社交、娱乐与卫生等需求瞬间拉满。",
        "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
      },
      {
        "name": {
          "zh-CN": "随时进入完整捏人模式 (Full CAS Edit)",
          "en": "Full CAS Edit Mode"
        },
        "command": "cas.fulleditmode",
        "desc": "在生活模式中随时进入捏人界面，重新编辑外观。",
        "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
      },
      {
        "name": {
          "zh-CN": "增加 50,000 模拟币 (Motherlode)",
          "en": "Motherlode 50k"
        },
        "command": "motherlode",
        "desc": "家庭资金增加 50,000 模拟币。",
        "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
      }
    ],
    "hasMods": true,
    "modInstallPath": "The Sims 4\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [
      {
        "category": "作弊总开关与状态指令 (Testing Cheats & Needs)",
        "commands": [
          {
            "name": {
              "zh-CN": "超级秘籍主开关 (必先输入)",
              "en": "Enable Testing Cheats"
            },
            "code": "testingcheats true",
            "desc": "解锁 Shift + 点击市民的全部隐藏调试动作菜单",
            "id": "the-sims-4_cmd_1",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "所有市民需求瞬间满绿",
              "en": "Fill All Commodities"
            },
            "code": "sims.fill_all_commodities",
            "desc": "将选中市民的饥饿、膀胱、精力、社交、娱乐与卫生等需求瞬间拉满。",
            "id": "the-sims-4_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "随时进入完整捏人模式 (Full CAS Edit)",
              "en": "Full CAS Edit Mode"
            },
            "code": "cas.fulleditmode",
            "desc": "在生活模式中随时进入捏人界面，重新编辑外观。",
            "id": "the-sims-4_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          }
        ]
      },
      {
        "category": "💰 家庭财富与资金设定 (Family Funds)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 50,000 模拟币 (Motherlode)",
              "en": "Motherlode 50k"
            },
            "code": "motherlode",
            "desc": "家庭资金增加 50,000 模拟币。",
            "id": "the-sims-4_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "直接设定家庭资金为 9,999,999",
              "en": "Set Exact Money"
            },
            "code": "money 9999999",
            "desc": "将家庭资金直接设定为 9,999,999 模拟币。",
            "id": "the-sims-4_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "大地图选房产直接免费入住 (Free Real Estate)",
              "en": "Free Real Estate"
            },
            "code": "freerealestate on",
            "desc": "开启后，在搬家界面选择房产可免费入住，不收取购置费用。",
            "id": "the-sims-4_cmd_6",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          }
        ]
      },
      {
        "category": "自由建造工具 (Master Builder Tools)",
        "commands": [
          {
            "name": {
              "zh-CN": "突破网格自由摆放物品",
              "en": "Move Objects Anywhere"
            },
            "code": "bb.moveobjects on",
            "desc": "开启后可自由摆放物体，不受网格限制，用 9/0 键调整高度，用 [ ] 键调整大小。",
            "id": "the-sims-4_cmd_7",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "解锁全职业限定专属高级家具建材",
              "en": "Unlock Career Objects"
            },
            "code": "bb.ignoregameplayunlocksentitlement",
            "desc": "无需达成宇航员、黑客职业满级即可使用专属家具",
            "id": "the-sims-4_cmd_8",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          },
          {
            "name": {
              "zh-CN": "解锁调试目录全部隐藏环境道具 (Debug Objects)",
              "en": "Show Hidden Objects"
            },
            "code": "bb.showhiddenobjects",
            "desc": "在建筑搜索栏输入 debug 即可使用游戏内所有隐藏树木与餐盘",
            "id": "the-sims-4_cmd_9",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://www.ea.com/games/the-sims/the-sims-4/pc/how-to-cheat"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "mccc",
        "title": "MC Command Center (MCCC)",
        "author": "Deaderpool",
        "category": "核心控制中心 (Master Controller)",
        "desc": "为模拟人生4提供更丰富的游戏控制与 NPC 剧情发展选项的控制中心模组，可通过电脑或市民菜单调整相关设置。",
        "dependencies": [
          "None"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Electronic Arts\\The Sims 4\\Mods\\MC_Command_Center\\",
        "installSteps": [
          "1. 解压放入 Mods 文件夹中的一级子目录；",
          "2. 游戏选项 -> 其他 -> 勾选“启用自定义内容与模组”以及“允许脚本模组”并重启游戏。"
        ],
        "nexusUrl": "https://deaderpool-mccc.com/downloads.html",
        "version": "2026.6.0",
        "isDirect": false
      },
      {
        "id": "ui-cheats",
        "title": "UI Cheats Extension",
        "author": "weerbesu",
        "category": "便民界面 (UI QoL)",
        "desc": "无需输入控制台代码，直接在界面上点击即可触发作弊：左键点击金钱栏 +$1000，右键点击金钱栏/需求条/技能条可设置数值，右键点击渴望目标或职业任务可直接完成。",
        "dependencies": [
          "None"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Electronic Arts\\The Sims 4\\Mods\\",
        "installSteps": [
          "1. 将 UI_Cheats_Extension.package 和 .ts4script 直接放入 Mods 根目录；",
          "2. 不要放入深层子目录，以防脚本失效。"
        ],
        "nexusUrl": "https://modthesims.info/d/558548",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 1222670,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-11",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26583607",
    "steamBuildUpdatedAt": "2026-12-01T17:55:35Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "更新后游戏会自动停用 Mod；先到作者处确认已适配，再在设置里重新启用。",
      "en": "Updates auto-disable mods. Check each mod's creator for an update, then re-enable in Game Options > Other."
    },
    "radarSummary": "Steam 在 2026-12-01 推送了新版本（build 26583607）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "更新后游戏会自动停用 Mod；先到作者处确认已适配，再在设置里重新启用。",
    "latestSteamPatch": "The Sims™ 4 Writer’s Room Kit & Walk-In Closet Kit Have Arrived",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567574874"
  },
  {
    "id": "planet-zoo",
    "rank": 79,
    "title": "Planet Zoo",
    "titles": {
      "en": "Planet Zoo",
      "zh-CN": "动物园之星",
      "zh-TW": "动物园之星",
      "ja": "Planet Zoo",
      "ko": "Planet Zoo",
      "ru": "Planet Zoo",
      "de": "Planet Zoo",
      "es": "Planet Zoo"
    },
    "aliases": [],
    "developer": "Frontier Developments",
    "releaseYear": 2019,
    "genre": "Zoo Management Sim",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Planet Zoo》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Planet Zoo does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Planet Zoo\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Set Money (设置金钱)"
      },
      {
        "key": "Num 2",
        "action": "Add Conservation Credits"
      },
      {
        "key": "Num 3",
        "action": "Max Staff Happiness"
      },
      {
        "key": "Num 4",
        "action": "Max Staff Energy"
      },
      {
        "key": "Num 5",
        "action": "Instant Research (瞬间研究)"
      },
      {
        "key": "Num 6",
        "action": "Money Multiplier (金钱倍率)"
      },
      {
        "key": "Num 7",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 703080,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/703080/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/planet-zoo-trainer/",
      "version": "v1.0.1-v1.4.2+",
      "optionsCount": 7,
      "lastUpdated": "2020-12-16",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 4",
              "action": "Max Staff Energy"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 1",
              "action": "设置金钱 (Set Money)"
            },
            {
              "key": "Num 2",
              "action": "Add Conservation Credits"
            },
            {
              "key": "Num 6",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Max Staff Happiness"
            },
            {
              "key": "Num 5",
              "action": "瞬间研究 (Instant Research)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-28",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "23333923",
    "steamBuildUpdatedAt": "2026-05-28T14:00:02Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "ACSE (Advanced Cobra Script Extender)",
      "url": "https://github.com/OpenNaja/ACSE"
    },
    "radarAdvice": {
      "zh-CN": "游戏补丁可能让 Mod 失效，更新后先等 ACSE 和各 Mod 作者确认适配。",
      "en": "Patches can break mods; after an update, wait for ACSE and mod authors to confirm compatibility."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-05-28（build 23333923），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏补丁可能让 Mod 失效，更新后先等 ACSE 和各 Mod 作者确认适配。",
    "latestSteamPatch": "Planet Zoo 2 - OUT NOW! 💚💚",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846018067944132"
  },
  {
    "id": "jurassic-world-evolution-2",
    "rank": 80,
    "title": "Jurassic World Evolution 2",
    "titles": {
      "en": "Jurassic World Evolution 2",
      "zh-CN": "侏罗纪世界：进化 2",
      "zh-TW": "侏罗纪世界：进化 2",
      "ja": "Jurassic World Evolution 2",
      "ko": "Jurassic World Evolution 2",
      "ru": "Jurassic World Evolution 2",
      "de": "Jurassic World Evolution 2",
      "es": "Jurassic World Evolution 2"
    },
    "aliases": [],
    "developer": "Frontier Developments",
    "releaseYear": 2021,
    "genre": "Dinosaur Theme Park Sim",
    "steamRating": "87% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Jurassic World Evolution 2》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Jurassic World Evolution 2 does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Jurassic World Evolution 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Edit Money (修改金钱)"
      },
      {
        "key": "Num 2",
        "action": "Money Multiplier (金钱倍率)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Facility Resources"
      },
      {
        "key": "Num 4",
        "action": "Instant Complete Tasks"
      },
      {
        "key": "Num 5",
        "action": "Zero Scientist Stress"
      },
      {
        "key": "Num 6",
        "action": "Max Scientist Stats"
      },
      {
        "key": "Num 7",
        "action": "Max Park Rating"
      },
      {
        "key": "Num 8",
        "action": "Dinosaurs: Max Health (最大生命)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1244460,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1244460/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/jurassic-world-evolution-2-trainer/",
      "version": "v1.0-v1.7.2+",
      "optionsCount": 12,
      "lastUpdated": "2023-05-11",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 8",
              "action": "最大生命 (Dinosaurs: Max Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Num 2",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Num 3",
              "action": "Infinite Facility Resources"
            },
            {
              "key": "Num 9",
              "action": "食物满值 (Dinosaurs: Max Food)"
            },
            {
              "key": "Num 0",
              "action": "水满值 (Dinosaurs: Max Water)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 6",
              "action": "Max Scientist Stats"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num +",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Instant Complete Tasks"
            },
            {
              "key": "Num 5",
              "action": "Zero Scientist Stress"
            },
            {
              "key": "Num 7",
              "action": "Max Park Rating"
            },
            {
              "key": "Num .",
              "action": "Dinosaurs: Max Comfort"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-28",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "18857191",
    "steamBuildUpdatedAt": "2025-06-19T10:00:04Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "ACSE (Advanced Cobra Script Extender)",
      "url": "https://github.com/OpenNaja/ACSE"
    },
    "radarAdvice": {
      "zh-CN": "游戏补丁可能让 Mod 失效，更新后先等 ACSE 和各 Mod 作者确认适配。",
      "en": "Patches can break mods; after an update, wait for ACSE and mod authors to confirm compatibility."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2025-06-19（build 18857191），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏补丁可能让 Mod 失效，更新后先等 ACSE 和各 Mod 作者确认适配。",
    "latestSteamPatch": "Jurassic World Evolution 3 is 33% off!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1835236783574267"
  },
  {
    "id": "euro-truck-simulator-2",
    "rank": 81,
    "title": "Euro Truck Simulator 2",
    "titles": {
      "en": "Euro Truck Simulator 2",
      "zh-CN": "欧洲卡车模拟 2",
      "zh-TW": "欧洲卡车模拟 2",
      "ja": "Euro Truck Simulator 2",
      "ko": "Euro Truck Simulator 2",
      "ru": "Euro Truck Simulator 2",
      "de": "Euro Truck Simulator 2",
      "es": "Euro Truck Simulator 2"
    },
    "aliases": [
      "欧卡2",
      "欧洲卡车模拟"
    ],
    "developer": "SCS Software",
    "releaseYear": 2012,
    "genre": "Truck Driving Sim",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "~ (Tilde 键)",
    "consoleEnableGuide": {
      "zh-CN": "用记事本打开 文档\\Euro Truck Simulator 2\\config.cfg，把 uset g_developer \"0\" 改成 \"1\"，uset g_console \"0\" 改成 \"1\" 并保存。进游戏后按 ~ 打开控制台输入指令。",
      "en": "Open Documents\\Euro Truck Simulator 2\\config.cfg in Notepad, change uset g_developer \"0\" to \"1\" and uset g_console \"0\" to \"1\", then save the file. In-game, press ~ to open the console and enter commands."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "时间直接调节至正午 12 点",
          "en": "Set Noon Time"
        },
        "command": "g_set_time 12 00",
        "desc": "将游戏内时间设置为中午 12 点。",
        "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Console/Commands"
      },
      {
        "name": {
          "zh-CN": "强制天气为大晴天消除暴雨",
          "en": "Clear Sunny Weather"
        },
        "command": "g_set_weather 0",
        "desc": "将天气设置为晴天（weather_index 0）。",
        "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Console/Commands"
      },
      {
        "name": {
          "zh-CN": "自由视角摄像机飞行速度设置",
          "en": "Set Fly Speed"
        },
        "command": "g_flyspeed 100",
        "desc": "调节自由视角（调试摄像机）的移动速度。",
        "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Configuration_variables"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Euro Truck Simulator 2\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [
      {
        "category": "👑 自由瞬移与时间天气控制 (Teleportation & Environment)",
        "commands": [
          {
            "name": {
              "zh-CN": "时间直接调节至正午 12 点",
              "en": "Set Noon Time"
            },
            "code": "g_set_time 12 00",
            "desc": "将游戏内时间设置为中午 12 点。",
            "id": "euro-truck-simulator-2_cmd_2",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Console/Commands"
          },
          {
            "name": {
              "zh-CN": "强制天气为大晴天消除暴雨",
              "en": "Clear Sunny Weather"
            },
            "code": "g_set_weather 0",
            "desc": "将天气设置为晴天（weather_index 0）。",
            "id": "euro-truck-simulator-2_cmd_3",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Console/Commands"
          },
          {
            "name": {
              "zh-CN": "自由视角摄像机飞行速度设置",
              "en": "Set Fly Speed"
            },
            "code": "g_flyspeed 100",
            "desc": "调节自由视角（调试摄像机）的移动速度。",
            "id": "euro-truck-simulator-2_cmd_4",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Configuration_variables"
          },
          {
            "name": {
              "zh-CN": "关闭路上 AI 车辆 (Disable Traffic)",
              "en": "Disable Traffic"
            },
            "code": "g_traffic 0",
            "desc": "将交通流量设为 0，关闭路上的 AI 车辆。",
            "id": "euro-truck-simulator-2_cmd_5",
            "syntax_type": "gm_command",
            "framework_required": "Native Engine Console",
            "source": "https://modding.scssoft.com/wiki/Documentation/Engine/Configuration_variables"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "promods-europe",
        "title": "ProMods Europe",
        "author": "ProMods Team",
        "category": "地图大修 (Map Expansion)",
        "desc": "大型地图扩展模组，重做英国、德国等地图，并新增多个国家/地区的公路网络。",
        "dependencies": [
          "All Map DLCs"
        ],
        "installPath": "%USERPROFILE%\\Documents\\Euro Truck Simulator 2\\mod\\",
        "installSteps": [
          "1. 将下载的 .scs 模组文件直接拖入 Documents\\Euro Truck Simulator 2\\mod 目录；",
          "2. 游戏中模组管理器依次排布启用。"
        ],
        "nexusUrl": "https://www.promods.net/",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 227300,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-18",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "26765198",
    "steamBuildUpdatedAt": "2026-11-18T18:10:44Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "大版本更新后，标了兼容版本的 Mod（如地图 Mod）会被停用，需等作者更新。",
      "en": "After major updates, mods pinned to older game versions (e.g. map mods) are blocked until authors update them."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-11-18（build 26765198），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "大版本更新后，标了兼容版本的 Mod（如地图 Mod）会被停用，需等作者更新。",
    "latestSteamPatch": "Volvo Trucks Iceland DLC Commercial Behind The Scenes",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567578763"
  },
  {
    "id": "snowrunner",
    "rank": 82,
    "title": "SnowRunner",
    "titles": {
      "en": "SnowRunner",
      "zh-CN": "雪地奔驰",
      "zh-TW": "雪地奔驰",
      "ja": "SnowRunner",
      "ko": "SnowRunner",
      "ru": "SnowRunner",
      "de": "SnowRunner",
      "es": "SnowRunner"
    },
    "aliases": [],
    "developer": "Saber Interactive",
    "releaseYear": 2021,
    "genre": "Off-Road Physics Sim",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《SnowRunner》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "SnowRunner does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "SnowRunner\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Vehicle Health (无限载具生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Fuel (无限燃料)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Repair Points"
      },
      {
        "key": "Num 4",
        "action": "Infinite Spare Tires"
      },
      {
        "key": "Num 5",
        "action": "Freeze Daytime (冻结时间)"
      },
      {
        "key": "Num 6",
        "action": "Daytime +1 Hour (时间 +1 小时)"
      },
      {
        "key": "Num 7",
        "action": "Daytime -1 Hour (时间 -1 小时)"
      },
      {
        "key": "Num 8",
        "action": "Set Game Speed (设置游戏速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1465360,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1465360/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/snowrunner-trainer/",
      "version": "v1.0-v20+",
      "optionsCount": 7,
      "lastUpdated": "2022-12-28",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限载具生命 (Infinite Vehicle Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 2",
              "action": "无限燃料 (Infinite Fuel)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Repair Points"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 5",
              "action": "冻结时间 (Freeze Daytime)"
            },
            {
              "key": "Num 6",
              "action": "时间 +1 小时 (Daytime +1 Hour)"
            },
            {
              "key": "Num 7",
              "action": "时间 -1 小时 (Daytime -1 Hour)"
            },
            {
              "key": "Num 8",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Infinite Spare Tires"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-29",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26218478",
    "steamBuildUpdatedAt": "2026-11-02T09:55:58Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "风灵月影修改器最后更新于 2022-12-28，早于 Steam 当前版本（2026-11-02，build 26218478），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "修改器早于当前游戏版本时，部分功能可能失效；用之前先备份存档，等修改器更新后再用更稳妥。",
    "latestSteamPatch": "Driver's Diary of November",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1850460852989632"
  },
  {
    "id": "forza-horizon-5",
    "rank": 83,
    "title": "Forza Horizon 5",
    "titles": {
      "en": "Forza Horizon 5",
      "zh-CN": "极限竞速：地平线 5",
      "zh-TW": "极限竞速：地平线 5",
      "ja": "Forza Horizon 5",
      "ko": "Forza Horizon 5",
      "ru": "Forza Horizon 5",
      "de": "Forza Horizon 5",
      "es": "Forza Horizon 5"
    },
    "aliases": [],
    "developer": "Playground Games",
    "releaseYear": 2021,
    "genre": "Open World Racing",
    "steamRating": "88% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Forza Horizon 5》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Forza Horizon 5 does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": false,
    "modInstallPath": "N/A",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1551360,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-12",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "recent-update",
    "radarStatusText": "🟡 刚更新 · Mod/修改器可能要等适配",
    "steamBuildId": "26593636",
    "steamBuildUpdatedAt": "2026-12-02T18:22:20Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 在 2026-12-02 推送了新版本（build 26593636）。依赖框架的 Mod 和修改器可能要等作者适配。",
    "radarRiskTitle": "⚠️ 刚更新 · Mod/修改器可能要等适配",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "The Holiday Season Starts with a Bentley Flying Spur",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1851095567573567"
  },
  {
    "id": "assetto-corsa",
    "rank": 84,
    "title": "Assetto Corsa",
    "titles": {
      "en": "Assetto Corsa",
      "zh-CN": "神力科莎",
      "zh-TW": "神力科莎",
      "ja": "Assetto Corsa",
      "ko": "Assetto Corsa",
      "ru": "Assetto Corsa",
      "de": "Assetto Corsa",
      "es": "Assetto Corsa"
    },
    "aliases": [],
    "developer": "Kunos Simulazioni",
    "releaseYear": 2014,
    "genre": "Racing Simulation",
    "steamRating": "92% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Assetto Corsa》没有游戏自带的打字控制台，本站目前也没有收录它的修改器和 Mod。",
      "en": "Assetto Corsa does not have a built-in typing console, and no trainer or mods are listed for it here yet."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Assetto Corsa\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 244210,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/244210/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-18",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "14923034",
    "steamBuildUpdatedAt": "2024-07-03T20:16:12Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Custom Shaders Patch (CSP)",
      "url": "https://acstuff.ru/patch/"
    },
    "radarAdvice": {
      "zh-CN": "CSP 只支持特定游戏版本，游戏更新后先等 CSP 出兼容版再玩。",
      "en": "CSP requires a specific Assetto Corsa version; after a game update, wait for a compatible CSP release."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2024-07-03（build 14923034），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "CSP 只支持特定游戏版本，游戏更新后先等 CSP 出兼容版再玩。",
    "latestSteamPatch": "Assetto Corsa EVO is OUT NOW in Steam Early Access!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1789039014339855"
  },
  {
    "id": "beamng-drive",
    "rank": 85,
    "title": "BeamNG.drive",
    "titles": {
      "en": "BeamNG.drive",
      "zh-CN": "BeamNG.drive",
      "zh-TW": "BeamNG.drive",
      "ja": "BeamNG.drive",
      "ko": "BeamNG.drive",
      "ru": "BeamNG.drive",
      "de": "BeamNG.drive",
      "es": "BeamNG.drive"
    },
    "aliases": [],
    "developer": "BeamNG",
    "releaseYear": 2015,
    "genre": "Soft-body Physics Vehicle Sim",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": true,
    "consoleShortcut": "~ 键 (Lua控制台) / F11 键 (世界编辑器)",
    "consoleEnableGuide": {
      "zh-CN": "游戏内随时按 ~ 键唤出 GE Lua 控制台用于输入 Lua 指令，按 F11 可以打开内置的 World Editor（世界编辑器）。另外，按 Insert 键可以修复并回正当前车辆（官方称 Repair / Rewind）；先按 Shift + C 切换到自由镜头，再按 F7 可以把车辆/角色移动到镜头所在位置（官方称 Drop Player at Camera）。",
      "en": "In-game, press ~ at any time to bring up the GE Lua console for entering Lua commands, and press F11 to open the built-in World Editor. Separately, pressing Insert repairs and resets the current vehicle (officially named Repair / Rewind); press Shift + C to switch to the free camera, then F7 to move the vehicle/character to wherever the camera currently is (officially named Drop Player at Camera)."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "BeamNG.drive\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 284160,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/284160/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-11",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "26758896",
    "steamBuildUpdatedAt": "2026-11-19T09:04:14Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": {
      "zh-CN": "大版本更新后游戏会自动停用 Mod，确认 Mod 已更新后再重新启用。",
      "en": "Major updates auto-disable mods; re-enable them after confirming they have been updated."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-11-19（build 26758896），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "大版本更新后游戏会自动停用 Mod，确认 Mod 已更新后再重新启用。",
    "latestSteamPatch": "Hotfixes for v0.40 Released",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847286114029423"
  },
  {
    "id": "persona-5-royal",
    "rank": 86,
    "title": "Persona 5 Royal",
    "titles": {
      "en": "Persona 5 Royal",
      "zh-CN": "女神异闻录 5 皇家版",
      "zh-TW": "女神异闻录 5 皇家版",
      "ja": "Persona 5 Royal",
      "ko": "Persona 5 Royal",
      "ru": "Persona 5 Royal",
      "de": "Persona 5 Royal",
      "es": "Persona 5 Royal"
    },
    "aliases": [],
    "developer": "ATLUS",
    "releaseYear": 2022,
    "genre": "JRPG",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Persona 5 Royal》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Persona 5 Royal does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Persona 5 Royal\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite SP (无限技能值 (SP))"
      },
      {
        "key": "Num 3",
        "action": "Infinite Bullets"
      },
      {
        "key": "Num 4",
        "action": "Melee Skills Don’t Cost HP"
      },
      {
        "key": "Num 5",
        "action": "Items Won’t Decrease (物品不减少)"
      },
      {
        "key": "Num 6",
        "action": "Edit Security Level"
      },
      {
        "key": "Num 7",
        "action": "Infinite Exp (无限经验)"
      },
      {
        "key": "Num 8",
        "action": "Exp Multiplier (经验倍率)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1687950,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/persona-5-royal-trainer/",
      "version": "v1.0-v1.04+",
      "optionsCount": 34,
      "lastUpdated": "2024-09-13",
      "platforms": [
        "Steam"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限技能值 (SP) (Infinite SP)"
            },
            {
              "key": "Num 4",
              "action": "Melee Skills Don’t Cost HP"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+F4",
              "action": "获得全部技能卡 (Obtain All Skill Cards)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Ctrl+F1",
              "action": "获得全部消耗品 (Obtain All Consumables)"
            },
            {
              "key": "Ctrl+F3",
              "action": "获得全部材料 (Obtain All Materials)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 6",
              "action": "Edit Security Level"
            },
            {
              "key": "Num 7",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Num 8",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Bullets"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit P Medals"
            },
            {
              "key": "Ctrl+F2",
              "action": "Obtain All Tools"
            },
            {
              "key": "Ctrl+F5",
              "action": "Obtain All Melee Weapons"
            },
            {
              "key": "Ctrl+F6",
              "action": "Obtain All Ranged Weapons"
            },
            {
              "key": "Ctrl+F7",
              "action": "Obtain All Protectors"
            },
            {
              "key": "Ctrl+F8",
              "action": "获得全部饰品 (Obtain All Accessories)"
            },
            {
              "key": "Ctrl+F9",
              "action": "获得全部服装 (Obtain All Outfits)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Knowledge"
            },
            {
              "key": "Alt+Num 2",
              "action": "Guts"
            },
            {
              "key": "Alt+Num 3",
              "action": "Proficiency"
            },
            {
              "key": "Alt+Num 4",
              "action": "Kindness"
            },
            {
              "key": "Alt+Num 5",
              "action": "Charm"
            },
            {
              "key": "Alt+Num 6",
              "action": "St"
            },
            {
              "key": "Alt+Num 7",
              "action": "Ma"
            },
            {
              "key": "Alt+Num 8",
              "action": "En"
            },
            {
              "key": "Alt+Num 9",
              "action": "Ag"
            },
            {
              "key": "Alt+Num 0",
              "action": "Lu"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-10",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "15515071",
    "steamBuildUpdatedAt": "2024-09-06T00:09:16Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Reloaded-II + Persona Essentials (p5rpc.modloader)",
      "url": "https://github.com/Sewer56/p5rpc.modloader"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2024-09-06（build 15515071），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Persona Anime Broadcast Sale",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314352081"
  },
  {
    "id": "persona-3-reload",
    "rank": 87,
    "title": "Persona 3 Reload",
    "titles": {
      "en": "Persona 3 Reload",
      "zh-CN": "女神异闻录 3 重制版",
      "zh-TW": "女神异闻录 3 重制版",
      "ja": "Persona 3 Reload",
      "ko": "Persona 3 Reload",
      "ru": "Persona 3 Reload",
      "de": "Persona 3 Reload",
      "es": "Persona 3 Reload"
    },
    "aliases": [],
    "developer": "ATLUS",
    "releaseYear": 2024,
    "genre": "JRPG",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Persona 3 Reload》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Persona 3 Reload does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Persona 3 Reload\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite SP (无限技能值 (SP))"
      },
      {
        "key": "Num –",
        "action": "Max Theurgy Gauge"
      },
      {
        "key": "Num 3",
        "action": "Skills Don’t Cost HP"
      },
      {
        "key": "Num 4",
        "action": "100% Weakness Attack"
      },
      {
        "key": "Num 5",
        "action": "100% Critical Chance (100% 暴击率)"
      },
      {
        "key": "Num 6",
        "action": "100% Shuffle Chance"
      },
      {
        "key": "Num 7",
        "action": "100% Drop Rate (100% 掉落率)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2161700,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2161700/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/persona-3-reload-trainer/",
      "version": "v1.0-v20260407+",
      "optionsCount": 35,
      "lastUpdated": "2026-06-07",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限技能值 (SP) (Infinite SP)"
            },
            {
              "key": "Num 3",
              "action": "Skills Don’t Cost HP"
            },
            {
              "key": "Num 8",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "获得全部技能卡 (Obtain All Skill Cards)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Obtain All Body Armors"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit Courage"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "消耗品不减少 (Consumables Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "获得全部消耗品 (Obtain All Consumables)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Obtain All Materials & Valuables"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 2",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Alt+Num 3",
              "action": "Easy Level Up Social Link"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num –",
              "action": "Max Theurgy Gauge"
            },
            {
              "key": "Num 4",
              "action": "100% Weakness Attack"
            },
            {
              "key": "Num 5",
              "action": "100% 暴击率 (100% Critical Chance)"
            },
            {
              "key": "Num 6",
              "action": "100% Shuffle Chance"
            },
            {
              "key": "Num 7",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "获得全部武器 (Obtain All Weapons)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Obtain All Footwears"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "获得全部饰品 (Obtain All Accessories)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "获得全部服装 (Obtain All Outfits)"
            },
            {
              "key": "Alt+Num 4",
              "action": "Obtain All Personas (100% Compendium)"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Charm"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Academics"
            },
            {
              "key": "Alt+Num 8",
              "action": "Edit ST"
            },
            {
              "key": "Alt+Num 9",
              "action": "Edit MA"
            },
            {
              "key": "Alt+Num 0",
              "action": "Edit EN"
            },
            {
              "key": "Alt+Num .",
              "action": "Edit AG"
            },
            {
              "key": "Alt+Num +",
              "action": "Edit LU"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-10-13",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "22672075",
    "steamBuildUpdatedAt": "2026-04-14T16:58:23Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Reloaded-II + Unreal Essentials",
      "url": "https://github.com/Reloaded-Project/Reloaded-II"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-04-14（build 22672075），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Persona Anime Broadcast Sale",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314352061"
  },
  {
    "id": "ff7-remake",
    "rank": 88,
    "title": "Final Fantasy VII Remake Intergrade",
    "titles": {
      "en": "Final Fantasy VII Remake Intergrade",
      "zh-CN": "最终幻想 7 重制版",
      "zh-TW": "最终幻想 7 重制版",
      "ja": "Final Fantasy VII Remake Intergrade",
      "ko": "Final Fantasy VII Remake Intergrade",
      "ru": "Final Fantasy VII Remake Intergrade",
      "de": "Final Fantasy VII Remake Intergrade",
      "es": "Final Fantasy VII Remake Intergrade"
    },
    "aliases": [],
    "developer": "Square Enix",
    "releaseYear": 2022,
    "genre": "Action RPG",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Final Fantasy VII Remake Intergrade》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Final Fantasy VII Remake Intergrade does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Final Fantasy VII Remake Intergrade\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Block All Damages"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite MP (无限魔法值 (MP))"
      },
      {
        "key": "Num 4",
        "action": "Max ATB Gauge"
      },
      {
        "key": "Num 5",
        "action": "Max Limit Gauge"
      },
      {
        "key": "Num 6",
        "action": "100% Critical Chance (100% 暴击率)"
      },
      {
        "key": "Num 7",
        "action": "One Hit Stagger"
      },
      {
        "key": "Num 8",
        "action": "Infinite Stagger Duration"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1462040,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1462040/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/final-fantasy-vii-remake-intergrade-trainer/",
      "version": "v1.0-v20261117+",
      "optionsCount": 25,
      "lastUpdated": "2026-11-22",
      "platforms": [
        "Steam",
        "Epic Games Store",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "God Mode/Block All Damages"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 3",
              "action": "无限魔法值 (MP) (Infinite MP)"
            },
            {
              "key": "Num 9",
              "action": "敌人无法攻击 (Enemies Can’t Attack)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num /",
              "action": "无限生命 (Motorcycle Battle: Infinite HP)"
            },
            {
              "key": "Alt+Num 1",
              "action": "无限技能值 (SP) (Infinite SP)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限物品 (Infinite Items)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 5",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "Max ATB Gauge"
            },
            {
              "key": "Num 5",
              "action": "Max Limit Gauge"
            },
            {
              "key": "Num 6",
              "action": "100% 暴击率 (100% Critical Chance)"
            },
            {
              "key": "Num 7",
              "action": "One Hit Stagger"
            },
            {
              "key": "Num 8",
              "action": "Infinite Stagger Duration"
            },
            {
              "key": "Num +",
              "action": "100% Summon Chance"
            },
            {
              "key": "Num –",
              "action": "Infinite Summon Duration"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "修改金币 (Gil) (Edit Gil)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "金币 (Gil)倍率 (Gil Multiplier)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "无限行动点 (AP) (Infinite AP)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "AP Multiplier"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Moogle Medal"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-09",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "21888968",
    "steamBuildUpdatedAt": "2026-02-18T04:04:54Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-02-18（build 21888968），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Prepurchase Available!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1842846814445854"
  },
  {
    "id": "ff16",
    "rank": 89,
    "title": "Final Fantasy XVI",
    "titles": {
      "en": "Final Fantasy XVI",
      "zh-CN": "最终幻想 16",
      "zh-TW": "最终幻想 16",
      "ja": "Final Fantasy XVI",
      "ko": "Final Fantasy XVI",
      "ru": "Final Fantasy XVI",
      "de": "Final Fantasy XVI",
      "es": "Final Fantasy XVI"
    },
    "aliases": [],
    "developer": "Square Enix",
    "releaseYear": 2024,
    "genre": "Action RPG",
    "steamRating": "80% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Final Fantasy XVI》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Final Fantasy XVI does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Final Fantasy XVI\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Max Limit Break Gauge"
      },
      {
        "key": "Num 4",
        "action": "Infinite Limit Break Duration"
      },
      {
        "key": "Num 5",
        "action": "Instant Skill Cooldown (技能瞬间冷却)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Shortcut Items"
      },
      {
        "key": "Num 7",
        "action": "Super Stagger Damage/Fast Takedown"
      },
      {
        "key": "Num 8",
        "action": "Stagger Damage Multiplier"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2515020,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2515020/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/final-fantasy-xvi-trainer/",
      "version": "v1.0+",
      "optionsCount": 26,
      "lastUpdated": "2024-09-17",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 5",
              "action": "技能瞬间冷却 (Instant Skill Cooldown)"
            },
            {
              "key": "Num 7",
              "action": "Super Stagger Damage/Fast Takedown"
            },
            {
              "key": "Num 8",
              "action": "Stagger Damage Multiplier"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Alt+Num 5",
              "action": "修改最大生命 (Edit Max HP)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 6",
              "action": "Infinite Shortcut Items"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "Edit Consumables Amount"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "修改材料数量 (Edit Materials Amount)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Alt+Num 1",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Alt+Num 2",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Alt+Num 3",
              "action": "修改能力点 (Edit Ability Points)"
            },
            {
              "key": "Alt+Num 4",
              "action": "能力点倍率 (Ability Points Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Max Limit Break Gauge"
            },
            {
              "key": "Num 4",
              "action": "Infinite Limit Break Duration"
            },
            {
              "key": "Num 9",
              "action": "Infinite Takedown Duration"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金币 (Gil) (Edit Gil)"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit STR"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit VIT"
            },
            {
              "key": "Alt+Num 8",
              "action": "Edit WIL"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-21",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "17373708",
    "steamBuildUpdatedAt": "2025-03-04T03:09:09Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "FFXVI Mod Loader (Reloaded-II)",
      "url": "https://github.com/Nenkai/ff16.utility.modloader"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-03-04（build 17373708），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "SQUARE ENIX Publisher Sale 2026",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1826992588604014"
  },
  {
    "id": "nier-automata",
    "rank": 90,
    "title": "NieR:Automata",
    "titles": {
      "en": "NieR:Automata",
      "zh-CN": "尼尔：机械纪元",
      "zh-TW": "尼尔：机械纪元",
      "ja": "NieR:Automata",
      "ko": "NieR:Automata",
      "ru": "NieR:Automata",
      "de": "NieR:Automata",
      "es": "NieR:Automata"
    },
    "aliases": [],
    "developer": "Square Enix / PlatinumGames",
    "releaseYear": 2017,
    "genre": "Action RPG",
    "steamRating": "87% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《NieR:Automata》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "NieR:Automata does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "NieR:Automata\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num +",
        "action": "God Mode/Ignore Hit (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Hacking Health"
      },
      {
        "key": "Num 3",
        "action": "Infinite Hacking Time"
      },
      {
        "key": "Num 4",
        "action": "Pod Programs No Cooldown"
      },
      {
        "key": "Num 5",
        "action": "Items Won’t Decrease (物品不减少)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Double Jumps (无限二段跳)"
      },
      {
        "key": "Num 7",
        "action": "Minimum Plug-in Chip Size"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 524220,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/524220/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/nier-automata-trainer/",
      "version": "v1.0-v20210318+",
      "optionsCount": 19,
      "lastUpdated": "2021-03-24",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num +",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hit)"
            },
            {
              "key": "Num 2",
              "action": "Infinite Hacking Health"
            },
            {
              "key": "Num 4",
              "action": "Pod Programs No Cooldown"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "无限生命 (Ending E Minigame: Infinite Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 5",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限金钱 (Infinite Money)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "无限物品 (Infinite Items)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "No Weapon Upgrade Requirements"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "No Pod Upgrade Requirements"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 2",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "F1",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Hacking Time"
            },
            {
              "key": "Num 6",
              "action": "无限二段跳 (Infinite Double Jumps)"
            },
            {
              "key": "Num 8",
              "action": "超级速度 (Super Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "Minimum Plug-in Chip Size"
            },
            {
              "key": "Num 9",
              "action": "慢动作 (Slow Motion)"
            },
            {
              "key": "Num .",
              "action": "One Hit Fill Hacking Gauge"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-08",
    "heatTier": "emerald",
    "compatibilityStatus": "yellow",
    "radarReason": "trainer-behind",
    "radarStatusText": "🟡 修改器早于当前游戏版本",
    "steamBuildId": "26534214",
    "steamBuildUpdatedAt": "2026-11-09T08:06:56Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "风灵月影修改器最后更新于 2021-03-24，早于 Steam 当前版本（2026-11-09，build 26534214），可能和当前版本对不上。",
    "radarRiskTitle": "⚠️ 修改器早于当前游戏版本",
    "radarRiskDesc": "修改器早于当前游戏版本时，部分功能可能失效；用之前先备份存档，等修改器更新后再用更稳妥。",
    "latestSteamPatch": "Bug Fix Notice",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1848664643354633"
  },
  {
    "id": "tales-of-arise",
    "rank": 91,
    "title": "Tales of Arise",
    "titles": {
      "en": "Tales of Arise",
      "zh-CN": "破晓传说",
      "zh-TW": "破晓传说",
      "ja": "Tales of Arise",
      "ko": "Tales of Arise",
      "ru": "Tales of Arise",
      "de": "Tales of Arise",
      "es": "Tales of Arise"
    },
    "aliases": [],
    "developer": "Bandai Namco",
    "releaseYear": 2021,
    "genre": "JRPG Action",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Tales of Arise》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Tales of Arise does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Tales of Arise\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite AG"
      },
      {
        "key": "Num 4",
        "action": "Infinite Boost Attacks"
      },
      {
        "key": "Num 5",
        "action": "Infinite CP (无限CP)"
      },
      {
        "key": "Num 6",
        "action": "Max Combo (最大连击)"
      },
      {
        "key": "Num 7",
        "action": "100% Critical Rate (100% 暴击率)"
      },
      {
        "key": "Num 8",
        "action": "100% Drop Rate (100% 掉落率)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 740130,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/740130/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/tales-of-arise-trainer/",
      "version": "v1.0-v1.07+",
      "optionsCount": 29,
      "lastUpdated": "2024-02-22",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num .",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num +",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Alt+Num 1",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "无限技能值 (SP) (Infinite SP)"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "SP Multiplier"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Alt+Num 2",
              "action": "食物无限持续 (Infinite Food Duration)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "修改消耗品 (Edit Consumables)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "修改材料 (Edit Materials)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Ignore Craft Weapon Requirements"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "Infinite Air Jumps"
            },
            {
              "key": "Alt+Num 3",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Alt+Num 4",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Alt+Num 5",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite AG"
            },
            {
              "key": "Num 4",
              "action": "Infinite Boost Attacks"
            },
            {
              "key": "Num 5",
              "action": "无限CP (Infinite CP)"
            },
            {
              "key": "Num 6",
              "action": "最大连击 (Max Combo)"
            },
            {
              "key": "Num 7",
              "action": "100% 暴击率 (100% Critical Rate)"
            },
            {
              "key": "Num 8",
              "action": "100% 掉落率 (100% Drop Rate)"
            },
            {
              "key": "Num 0",
              "action": "Infinite Mid-Air Evasions"
            },
            {
              "key": "Alt+Num 6",
              "action": "Fishing: Fast Lure"
            },
            {
              "key": "Alt+Num 7",
              "action": "瞬间上钩 (Fishing: Instant Catch)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit GALD"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Max Arte Proficiency"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "Minimum Enhance Accessory Requirements"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-14",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "12823607",
    "steamBuildUpdatedAt": "2023-12-12T01:00:21Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-12-12（build 12823607），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Tales of Eternia Remastered is now available!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846651706689775"
  },
  {
    "id": "like-a-dragon-infinite-wealth",
    "rank": 92,
    "title": "Like a Dragon: Infinite Wealth",
    "titles": {
      "en": "Like a Dragon: Infinite Wealth",
      "zh-CN": "人中之龙 8",
      "zh-TW": "人中之龙 8",
      "ja": "Like a Dragon: Infinite Wealth",
      "ko": "Like a Dragon: Infinite Wealth",
      "ru": "Like a Dragon: Infinite Wealth",
      "de": "Like a Dragon: Infinite Wealth",
      "es": "Like a Dragon: Infinite Wealth"
    },
    "aliases": [],
    "developer": "Ryu Ga Gotoku Studio",
    "releaseYear": 2024,
    "genre": "Turn-Based RPG",
    "steamRating": "90% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Like a Dragon: Infinite Wealth》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Like a Dragon: Infinite Wealth does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Like a Dragon: Infinite Wealth\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite MP (无限魔法值 (MP))"
      },
      {
        "key": "Num 3",
        "action": "Max Hype Gauge"
      },
      {
        "key": "Num 4",
        "action": "Infinite Dragon’s Resurgence Duration"
      },
      {
        "key": "Num 5",
        "action": "Stealth Mode (隐身模式)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Street Surfer Battery"
      },
      {
        "key": "Num 7",
        "action": "Max Poundmates Level"
      },
      {
        "key": "Num 8",
        "action": "Infinite Exp (无限经验)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 2072450,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/2072450/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/like-a-dragon-infinite-wealth-trainer/",
      "version": "v1.13-v1.17+",
      "optionsCount": 64,
      "lastUpdated": "2024-02-27",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限魔法值 (MP) (Infinite MP)"
            },
            {
              "key": "Num 5",
              "action": "隐身模式 (Stealth Mode)"
            },
            {
              "key": "PageUp",
              "action": "Super Damage/Easy Kills"
            },
            {
              "key": "PageDown",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Insert",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Shift+F4",
              "action": "无限技能值 (SP) (Sujimon: Infinite SP)"
            },
            {
              "key": "Shift+F5",
              "action": "无限魔法值 (MP) (Sujimon: Infinite MP)"
            },
            {
              "key": "Shift+F6",
              "action": "一击必杀 (Sujimon: One Hit Kills)"
            },
            {
              "key": "Ctrl+F1",
              "action": "无限生命 (Dondoko Island: Infinite Health)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "金钱倍率 (Money Multiplier)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Recovery Items Amount"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Edit Status Items Amount"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Edit Battle Items Amount"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Edit Growth Items Amount"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "修改材料数量 (Edit Materials Amount)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Edit Sujimon Items Amount"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Edit Etc. Items Amount"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "No Crafting Material Cost"
            },
            {
              "key": "Ctrl+Num .",
              "action": "No Cooking Material Cost"
            },
            {
              "key": "Shift+F2",
              "action": "无限食物 (Crazy Delivery: Infinite Food)"
            },
            {
              "key": "Ctrl+F3",
              "action": "Dondoko Island: Infinite Basic Resources"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Num 7",
              "action": "Max Poundmates Level"
            },
            {
              "key": "Num 8",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Num 9",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Num 0",
              "action": "无限职业经验 (Infinite Job Exp)"
            },
            {
              "key": "Num .",
              "action": "职业经验倍率 (Job Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num +",
              "action": "Infinite Personality Exp"
            },
            {
              "key": "Ctrl+Num –",
              "action": "Personality Exp Multiplier"
            },
            {
              "key": "Ctrl+Num /",
              "action": "Infinite Awakening Exp"
            },
            {
              "key": "Ctrl+Num *",
              "action": "Awakening Exp Multiplier"
            },
            {
              "key": "Alt+Num 1",
              "action": "Edit Shogi Points"
            },
            {
              "key": "Alt+Num 2",
              "action": "Edit Fortune Points"
            },
            {
              "key": "Alt+Num 3",
              "action": "Edit Miss Match Points"
            },
            {
              "key": "Alt+Num 4",
              "action": "Edit Delivery Points"
            },
            {
              "key": "Alt+Num 5",
              "action": "Edit Sujimon League Points"
            },
            {
              "key": "Alt+Num 6",
              "action": "Edit Can Quest Points"
            },
            {
              "key": "Alt+Num 7",
              "action": "Edit Golf Points"
            },
            {
              "key": "Alt+Num 8",
              "action": "Edit Batting Center Points"
            },
            {
              "key": "Alt+Num +",
              "action": "Edit Recycling Center Points"
            },
            {
              "key": "Alt+Num –",
              "action": "Edit Snap Points"
            },
            {
              "key": "Shift+F1",
              "action": "最高分 (Crazy Delivery: Max Score)"
            },
            {
              "key": "Shift+F7",
              "action": "经验满值 (Sujimon: Max Exp)"
            },
            {
              "key": "Shift+F8",
              "action": "友好度满值 (Sujimon: Max Friendship)"
            },
            {
              "key": "Ctrl+F4",
              "action": "Karaoke: Perfect Score"
            },
            {
              "key": "Ctrl+F7",
              "action": "最高分 (Can Quest: Max Score)"
            },
            {
              "key": "Ctrl+F8",
              "action": "最高分 (Golf: Max Score (Closest to the Pin))"
            },
            {
              "key": "Shift+F9",
              "action": "最高分 (Sicko Snap: Max Score)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Shift+Num *",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "Max Hype Gauge"
            },
            {
              "key": "Num 4",
              "action": "Infinite Dragon’s Resurgence Duration"
            },
            {
              "key": "Num 6",
              "action": "Infinite Street Surfer Battery"
            },
            {
              "key": "Num +",
              "action": "无限羁绊 (Infinite Bond)"
            },
            {
              "key": "Num –",
              "action": "羁绊倍率 (Bond Multiplier)"
            },
            {
              "key": "Shift+Num /",
              "action": "Easy Complete Challenges"
            },
            {
              "key": "Alt+Num 9",
              "action": "Edit m HOLD’EM Chips"
            },
            {
              "key": "Alt+Num 0",
              "action": "Edit Casino Chips"
            },
            {
              "key": "Alt+Num .",
              "action": "Edit Wooden Tags"
            },
            {
              "key": "Shift+F3",
              "action": "无限加速 (Crazy Delivery: Infinite Boost)"
            },
            {
              "key": "Ctrl+F2",
              "action": "Dondoko Island: Edit Dokobucks"
            },
            {
              "key": "Ctrl+F5",
              "action": "Darts: Always Win"
            },
            {
              "key": "Ctrl+F6",
              "action": "Miss Match: Max Love"
            },
            {
              "key": "Ctrl+F9",
              "action": "Golf: Infinite Shots (Bingo Challenge)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-28",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "17233673",
    "steamBuildUpdatedAt": "2025-03-24T19:02:31Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Shin Ryu Mod Manager (SRMM)",
      "url": "https://github.com/SRMM-Studio/ShinRyuModManager"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2025-03-24（build 17233673），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Yakuza Kiwami 3 & Dark Ties is Now Available!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1824644522840923"
  },
  {
    "id": "yakuza-like-a-dragon",
    "rank": 93,
    "title": "Yakuza: Like a Dragon",
    "titles": {
      "en": "Yakuza: Like a Dragon",
      "zh-CN": "人中之龙 7",
      "zh-TW": "人中之龙 7",
      "ja": "Yakuza: Like a Dragon",
      "ko": "Yakuza: Like a Dragon",
      "ru": "Yakuza: Like a Dragon",
      "de": "Yakuza: Like a Dragon",
      "es": "Yakuza: Like a Dragon"
    },
    "aliases": [],
    "developer": "Ryu Ga Gotoku Studio",
    "releaseYear": 2020,
    "genre": "Turn-Based RPG",
    "steamRating": "95% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Yakuza: Like a Dragon》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Yakuza: Like a Dragon does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Yakuza: Like a Dragon\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite HP (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite MP (无限魔法值 (MP))"
      },
      {
        "key": "Num 3",
        "action": "Infinite Recovery Items"
      },
      {
        "key": "Num 4",
        "action": "Infinite Status Items"
      },
      {
        "key": "Num 5",
        "action": "Infinite Battle Items"
      },
      {
        "key": "Num 6",
        "action": "Infinite Growth Items"
      },
      {
        "key": "Num 7",
        "action": "Infinite Materials (无限材料)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Other Items"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1235140,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1235140/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/yakuza-like-a-dragon-trainer/",
      "version": "v1.0+",
      "optionsCount": 30,
      "lastUpdated": "2020-11-13",
      "platforms": [
        "Steam"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite HP)"
            },
            {
              "key": "Num 2",
              "action": "无限魔法值 (MP) (Infinite MP)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Alt+Num 4",
              "action": "无限生命 (Dragon Kart: Infinite HP)"
            },
            {
              "key": "Alt+Num 9",
              "action": "Management: Edit Funds"
            },
            {
              "key": "Alt+Num 0",
              "action": "Management: Max Employee Happiness"
            },
            {
              "key": "Alt+Num .",
              "action": "Management: Max Shareholder Meeting Command Points"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 3",
              "action": "Infinite Recovery Items"
            },
            {
              "key": "Num 4",
              "action": "Infinite Status Items"
            },
            {
              "key": "Num 5",
              "action": "Infinite Battle Items"
            },
            {
              "key": "Num 6",
              "action": "Infinite Growth Items"
            },
            {
              "key": "Num 7",
              "action": "无限材料 (Infinite Materials)"
            },
            {
              "key": "Num 8",
              "action": "Infinite Other Items"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改金钱 (Edit Money)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 3",
              "action": "无限经验 (Infinite Exp)"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "经验倍率 (Exp Multiplier)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "无限职业经验 (Infinite Job Exp)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "职业经验倍率 (Job Exp Multiplier)"
            },
            {
              "key": "Alt+Num 2",
              "action": "最高分 (Can Quest: Max Score)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "无限羁绊 (Infinite Bond)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "羁绊倍率 (Bond Multiplier)"
            },
            {
              "key": "Alt+Num 1",
              "action": "Can Quest: Edit Tokens"
            },
            {
              "key": "Alt+Num 3",
              "action": "Dragon Kart: Edit Tokens"
            },
            {
              "key": "Alt+Num 5",
              "action": "Dragon Kart: Freeze AI Karts"
            },
            {
              "key": "Alt+Num 6",
              "action": "Batting Center: Edit Tokens"
            },
            {
              "key": "Alt+Num 7",
              "action": "Slot Machine: Edit Tokens"
            },
            {
              "key": "Alt+Num 8",
              "action": "Shogi: Edit Tokens"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-08-09",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "7362542",
    "steamBuildUpdatedAt": "2021-09-21T01:00:26Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Shin Ryu Mod Manager (SRMM)",
      "url": "https://github.com/SRMM-Studio/ShinRyuModManager"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2021-09-21（build 7362542），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Yakuza Kiwami 3 & Dark Ties is Now Available!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1824644522840924"
  },
  {
    "id": "star-wars-jedi-survivor",
    "rank": 94,
    "title": "Star Wars Jedi: Survivor",
    "titles": {
      "en": "Star Wars Jedi: Survivor",
      "zh-CN": "星球大战绝地：幸存者",
      "zh-TW": "星球大战绝地：幸存者",
      "ja": "Star Wars Jedi: Survivor",
      "ko": "Star Wars Jedi: Survivor",
      "ru": "Star Wars Jedi: Survivor",
      "de": "Star Wars Jedi: Survivor",
      "es": "Star Wars Jedi: Survivor"
    },
    "aliases": [],
    "developer": "Respawn Entertainment",
    "releaseYear": 2023,
    "genre": "Action Adventure",
    "steamRating": "67% Mixed",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Star Wars Jedi: Survivor》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Star Wars Jedi: Survivor does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Star Wars Jedi: Survivor\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode/Ignore Hits (无敌模式/无视攻击)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 3",
        "action": "Infinite Stamina (无限耐力)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Force (无限原力)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Ammo (无限弹药)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Slow Charge"
      },
      {
        "key": "Num 7",
        "action": "Infinite Health Pots"
      },
      {
        "key": "Num 8",
        "action": "Super Stamina Damage/One Hit Stagger"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1774580,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/star-wars-jedi-survivor-trainer/",
      "version": "v20241212+",
      "optionsCount": 14,
      "lastUpdated": "2025-06-09",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式/无视攻击 (God Mode/Ignore Hits)"
            },
            {
              "key": "Num 2",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 3",
              "action": "无限耐力 (Infinite Stamina)"
            },
            {
              "key": "Num 5",
              "action": "无限弹药 (Infinite Ammo)"
            },
            {
              "key": "Num 7",
              "action": "Infinite Health Pots"
            },
            {
              "key": "Num 8",
              "action": "Super Stamina Damage/One Hit Stagger"
            },
            {
              "key": "Num 9",
              "action": "Stamina Damage Multiplier"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "修改最大耐力 (Edit Max Stamina)"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "修改技能点 (Edit Skill Points)"
            }
          ]
        },
        {
          "category": "📈 等级与属性 (Level & Stats)",
          "items": [
            {
              "key": "Ctrl+Num 4",
              "action": "Fast Level Up"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "经验倍率 (Exp Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Ctrl+Num 7",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "设置移动速度 (Set Movement Speed)"
            },
            {
              "key": "Ctrl+Num 0",
              "action": "设置跳跃高度 (Set Jump Height)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 4",
              "action": "无限原力 (Infinite Force)"
            },
            {
              "key": "Num 6",
              "action": "Infinite Slow Charge"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Edit Max Force"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-07",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "15643690",
    "steamBuildUpdatedAt": "2024-09-12T14:00:39Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2024-09-12（build 15643690），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Members get full access to 2 Star Wars™ games",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1819386365102514"
  },
  {
    "id": "star-wars-jedi-fallen-order",
    "rank": 95,
    "title": "Star Wars Jedi: Fallen Order",
    "titles": {
      "en": "Star Wars Jedi: Fallen Order",
      "zh-CN": "星球大战绝地：陨落的武士团",
      "zh-TW": "星球大战绝地：陨落的武士团",
      "ja": "Star Wars Jedi: Fallen Order",
      "ko": "Star Wars Jedi: Fallen Order",
      "ru": "Star Wars Jedi: Fallen Order",
      "de": "Star Wars Jedi: Fallen Order",
      "es": "Star Wars Jedi: Fallen Order"
    },
    "aliases": [],
    "developer": "Respawn Entertainment",
    "releaseYear": 2019,
    "genre": "Action Adventure",
    "steamRating": "89% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Star Wars Jedi: Fallen Order》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Star Wars Jedi: Fallen Order does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Star Wars Jedi: Fallen Order\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Max Block Stamina"
      },
      {
        "key": "Num 3",
        "action": "Infinite Force (无限原力)"
      },
      {
        "key": "Num 4",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Num 5",
        "action": "Super Jump (超级跳跃)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Skill Points (无限技能点)"
      },
      {
        "key": "Num 0",
        "action": "One Hit Kill (一击必杀)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1172380,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1172380/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/star-wars-jedi-fallen-order-trainer/",
      "version": "v1.0-v20191118+",
      "optionsCount": 7,
      "lastUpdated": "2019-11-18",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "Max Block Stamina"
            },
            {
              "key": "Num 6",
              "action": "无限技能点 (Infinite Skill Points)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 4",
              "action": "设置游戏速度 (Set Game Speed)"
            },
            {
              "key": "Num 5",
              "action": "超级跳跃 (Super Jump)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 3",
              "action": "无限原力 (Infinite Force)"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-24",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10360016",
    "steamBuildUpdatedAt": "2023-01-31T12:09:17Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-01-31（build 10360016），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "May the 4th be with you",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1798454487642670"
  },
  {
    "id": "dead-space-remake",
    "rank": 96,
    "title": "Dead Space Remake",
    "titles": {
      "en": "Dead Space Remake",
      "zh-CN": "死亡空间：重制版",
      "zh-TW": "死亡空间：重制版",
      "ja": "Dead Space Remake",
      "ko": "Dead Space Remake",
      "ru": "Dead Space Remake",
      "de": "Dead Space Remake",
      "es": "Dead Space Remake"
    },
    "aliases": [],
    "developer": "Motive / EA",
    "releaseYear": 2023,
    "genre": "Sci-Fi Survival Horror",
    "steamRating": "91% Very Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dead Space Remake》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dead Space Remake does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dead Space Remake\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Stasis Energy"
      },
      {
        "key": "Num 3",
        "action": "Infinite Ammo/No Reload (无限弹药/无需换弹)"
      },
      {
        "key": "Num 4",
        "action": "Items Won’t Decrease (物品不减少)"
      },
      {
        "key": "Num 5",
        "action": "Edit Credits (修改信用点)"
      },
      {
        "key": "Num 6",
        "action": "Credit Multiplier"
      },
      {
        "key": "Num 7",
        "action": "Edit Nodes"
      },
      {
        "key": "Num 8",
        "action": "Node Multiplier"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1693980,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dead-space-remake-trainer/",
      "version": "v1.0+",
      "optionsCount": 13,
      "lastUpdated": "2023-01-30",
      "platforms": [],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "Infinite Stasis Energy"
            },
            {
              "key": "Num 3",
              "action": "无限弹药/无需换弹 (Infinite Ammo/No Reload)"
            },
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kills)"
            },
            {
              "key": "Num .",
              "action": "伤害倍率 (Damage Multiplier)"
            },
            {
              "key": "Num +",
              "action": "防御倍率 (Defense Multiplier)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "无限氧气 (Infinite Oxygen)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 4",
              "action": "物品不减少 (Items Won’t Decrease)"
            },
            {
              "key": "Num 5",
              "action": "修改信用点 (Edit Credits)"
            },
            {
              "key": "Num 6",
              "action": "Credit Multiplier"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 7",
              "action": "Edit Nodes"
            },
            {
              "key": "Num 8",
              "action": "Node Multiplier"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-06",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10602756",
    "steamBuildUpdatedAt": "2023-02-27T16:08:18Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Frosty Mod Manager (Frosty Toolsuite)",
      "url": "https://github.com/CadeEvs/FrostyToolsuite"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-02-27（build 10602756），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Battlefield 2042 | Dead Space",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/5842939267353603796"
  },
  {
    "id": "dead-cells",
    "rank": 97,
    "title": "Dead Cells",
    "titles": {
      "en": "Dead Cells",
      "zh-CN": "死亡细胞",
      "zh-TW": "死亡细胞",
      "ja": "Dead Cells",
      "ko": "Dead Cells",
      "ru": "Dead Cells",
      "de": "Dead Cells",
      "es": "Dead Cells"
    },
    "aliases": [],
    "developer": "Motion Twin",
    "releaseYear": 2018,
    "genre": "Roguelite Metroidvania",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "无原生打字控制台 (请使用修改器或离线前置)",
    "consoleEnableGuide": {
      "zh-CN": "《Dead Cells》没有游戏自带的打字控制台。想改数值可以看下方【修改器】专区（风灵月影 FLiNG 的第三方修改器，功能以修改器页面为准）。只在单机离线时用，用之前先手动备份存档。",
      "en": "Dead Cells does not have a built-in typing console. See the Trainer tab below (a third-party FLiNG trainer; check its page for the actual options). Use it offline in single-player only, and back up your saves first."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Dead Cells\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Infinite Health (无限生命)"
      },
      {
        "key": "Num 2",
        "action": "Invulnerable/Ignore Damage"
      },
      {
        "key": "Num 3",
        "action": "Edit Max Health (修改最大生命)"
      },
      {
        "key": "Num 4",
        "action": "Infinite Arrow/Ammo (无限箭矢/弹药)"
      },
      {
        "key": "Num 5",
        "action": "Skills No Cooldown (技能无冷却)"
      },
      {
        "key": "Num 6",
        "action": "Infinite Jumps (无限跳跃)"
      },
      {
        "key": "Num 7",
        "action": "Freeze Timer (冻结计时器)"
      },
      {
        "key": "Num 8",
        "action": "Infinite Money (无限金钱)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 588650,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/dead-cells-trainer/",
      "version": "v1.9-v35+",
      "optionsCount": 13,
      "lastUpdated": "2024-10-10",
      "platforms": [
        "Steam",
        "Epic Games Store",
        "GOG",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无限生命 (Infinite Health)"
            },
            {
              "key": "Num 2",
              "action": "Invulnerable/Ignore Damage"
            },
            {
              "key": "Num 3",
              "action": "修改最大生命 (Edit Max Health)"
            },
            {
              "key": "Num 4",
              "action": "无限箭矢/弹药 (Infinite Arrow/Ammo)"
            },
            {
              "key": "Num 5",
              "action": "技能无冷却 (Skills No Cooldown)"
            },
            {
              "key": "Num 0",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "伤害倍率 (Damage Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Num 8",
              "action": "无限金钱 (Infinite Money)"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "金钱倍率 (Money Multiplier)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 6",
              "action": "无限跳跃 (Infinite Jumps)"
            },
            {
              "key": "Num 7",
              "action": "冻结计时器 (Freeze Timer)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 9",
              "action": "Edit Cells"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-05",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "23762174",
    "steamBuildUpdatedAt": "2026-06-16T12:31:17Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": null,
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2026-06-16（build 23762174），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "Dead Cells Stability Patch: Less Null Access, More Monster Slaying.",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1835236783570585"
  },
  {
    "id": "hades",
    "rank": 98,
    "title": "Hades",
    "titles": {
      "en": "Hades",
      "zh-CN": "黑帝斯",
      "zh-TW": "黑帝斯",
      "ja": "Hades",
      "ko": "Hades",
      "ru": "Hades",
      "de": "Hades",
      "es": "Hades"
    },
    "aliases": [
      "哈迪斯",
      "黑帝斯"
    ],
    "developer": "Supergiant Games",
    "releaseYear": 2020,
    "genre": "Roguelike Action",
    "steamRating": "98% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "选项内置 '神魔模式' (God Mode) 或 Mod 控制台 (~)",
    "consoleEnableGuide": {
      "zh-CN": "游戏设置菜单中可以随时开启官方自带的「神魔模式 (God Mode)」（铁人模式存档下不可用）。开启后角色获得 20% 伤害减免；此后每局游戏以死亡结束（而不是成功逃离冥界）就会再增加 2% 减免，最高可以叠到 80%。该模式能随时在选项里开关：关闭后会保留已经叠加的百分比，不会清零；使用该模式不会锁定成就或内容。",
      "en": "The built-in God Mode can be switched on at any time from the settings menu (it's unavailable on a Hell Mode save). Once enabled, you get 20% damage resistance; after that, each run that ends in death — rather than a successful escape — adds another 2%, up to a cap of 80%. It can be toggled on and off at any time in the options: turning it off keeps whatever percentage you've already built up instead of resetting it, and using it does not lock you out of achievements or content."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Hades\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "God Mode (无敌模式)"
      },
      {
        "key": "Num 2",
        "action": "100% Critical Rate (100% 暴击率)"
      },
      {
        "key": "Num 3",
        "action": "Super Damage/One Hit Kill (超级伤害/一击必杀)"
      },
      {
        "key": "Num 4",
        "action": "Damage Multiplier (伤害倍率)"
      },
      {
        "key": "Num 5",
        "action": "Set Player Speed (设置玩家速度)"
      },
      {
        "key": "Num 6",
        "action": "Set Game Speed (设置游戏速度)"
      },
      {
        "key": "Ctrl+Num 1",
        "action": "Gold (金币)"
      },
      {
        "key": "Ctrl+Num 2",
        "action": "Keys (钥匙)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [],
    "communityReviews": [],
    "steamAppId": 1145360,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/hades-trainer/",
      "version": "v1.0-v1.38+ /DirectX/Vulkan",
      "optionsCount": 15,
      "lastUpdated": "2021-09-02",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌模式 (God Mode)"
            },
            {
              "key": "Num 3",
              "action": "超级伤害/一击必杀 (Super Damage/One Hit Kill)"
            },
            {
              "key": "Num 4",
              "action": "伤害倍率 (Damage Multiplier)"
            }
          ]
        },
        {
          "category": "💰 资源与物品 (Resources & Items)",
          "items": [
            {
              "key": "Ctrl+Num 1",
              "action": "金币 (Gold)"
            },
            {
              "key": "Ctrl+Num 2",
              "action": "钥匙 (Keys)"
            },
            {
              "key": "Ctrl+Num 5",
              "action": "Gemstones"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 5",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Num 6",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 2",
              "action": "100% 暴击率 (100% Critical Rate)"
            },
            {
              "key": "Ctrl+Num 3",
              "action": "Darkness"
            },
            {
              "key": "Ctrl+Num 4",
              "action": "Reroll Stones"
            },
            {
              "key": "Ctrl+Num 6",
              "action": "Diamond"
            },
            {
              "key": "Ctrl+Num 7",
              "action": "Titan Blood"
            },
            {
              "key": "Ctrl+Num 8",
              "action": "Nectar"
            },
            {
              "key": "Ctrl+Num 9",
              "action": "Ambrosia"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-04",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10929685",
    "steamBuildUpdatedAt": "2023-04-12T14:20:17Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Mod Importer (SGG-Modding)",
      "url": "https://github.com/SGG-Modding/ModImporter"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2023-04-12（build 10929685），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "New Hades Merchandise!",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1849827110444301"
  },
  {
    "id": "hollow-knight",
    "rank": 99,
    "title": "Hollow Knight",
    "titles": {
      "en": "Hollow Knight",
      "zh-CN": "空洞骑士",
      "zh-TW": "空洞骑士",
      "ja": "Hollow Knight",
      "ko": "Hollow Knight",
      "ru": "Hollow Knight",
      "de": "Hollow Knight",
      "es": "Hollow Knight"
    },
    "aliases": [
      "空洞骑士"
    ],
    "developer": "Team Cherry",
    "releaseYear": 2017,
    "genre": "Metroidvania Action",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "F1 键 (通过 Scarab 安装 DebugMod)",
    "consoleEnableGuide": {
      "zh-CN": "通过 Scarab 模组管理器安装 DebugMod。进游戏后默认按 F1 唤出完整的图形化调试菜单 (Toggle All UI)，里面有无敌 (Invincible) 和无限灵魂 (Infinite Soul) 开关，还可以解锁或修复全部护符；另外可以用存档点 (Save States) 和梦之门位置标记，在已经记录过的地点之间快速传送。",
      "en": "Install DebugMod through the Scarab mod manager. In-game, the default key F1 brings up the full graphical debug menu (Toggle All UI), which includes Invincible and Infinite Soul toggles and lets you unlock or repair every charm. It also lets you warp quickly between recorded locations using Save States and Dream Gate position markers."
    },
    "popularCommands": [],
    "hasMods": true,
    "modInstallPath": "Hollow Knight\\Mods",
    "mustHaveMods": [],
    "hasTrainer": true,
    "trainerHotkeys": [
      {
        "key": "Num 1",
        "action": "Invincible (无敌)"
      },
      {
        "key": "Num 2",
        "action": "Infinite Soul"
      },
      {
        "key": "Num 3",
        "action": "Fast Attack Speed"
      },
      {
        "key": "Num 4",
        "action": "Infinite Double Jumps (无限二段跳)"
      },
      {
        "key": "Num 5",
        "action": "Infinite Dashes"
      },
      {
        "key": "Num 6",
        "action": "Infinite Geo"
      },
      {
        "key": "Num 7",
        "action": "Geo Multiplier"
      },
      {
        "key": "Num 8",
        "action": "Set Player Speed (设置玩家速度)"
      }
    ],
    "consoleCategories": [],
    "curatedMods": [
      {
        "id": "scarab-installer",
        "title": "Scarab",
        "author": "fifty-six",
        "category": "安装器工具 (Installer)",
        "desc": "空洞骑士的模组管理器，用于下载、更新和管理模组。",
        "dependencies": [
          "None"
        ],
        "installPath": "Hollow Knight\\",
        "installSteps": [
          "1. 运行 Scarab.exe，自动识别空洞骑士安装路径；",
          "2. 搜索对应模组点击 Install 进行安装。"
        ],
        "nexusUrl": "https://github.com/fifty-six/Scarab",
        "version": "2.7.0.0",
        "downloadUrl": "https://github.com/fifty-six/Scarab/releases/download/v2.7.0.0/windows.zip",
        "downloadFilename": "windows.zip",
        "isDirect": true
      }
    ],
    "communityReviews": [],
    "steamAppId": 367520,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg",
    "trainerInfo": {
      "author": "风灵月影 (FLiNG)",
      "officialUrl": "https://flingtrainer.com/trainer/hollow-knight-trainer/",
      "version": "v1.4.3.2-v1.5.80+",
      "optionsCount": 11,
      "lastUpdated": "2023-07-13",
      "platforms": [
        "Steam",
        "Xbox/Game Pass"
      ],
      "antiCheat": false,
      "offlineOnly": false,
      "hotkeysCategorized": [
        {
          "category": "⚔️ 战斗与生存 (Combat & Survival)",
          "items": [
            {
              "key": "Num 0",
              "action": "一击必杀 (One Hit Kill)"
            }
          ]
        },
        {
          "category": "🌍 移动与世界 (Movement & World)",
          "items": [
            {
              "key": "Num 3",
              "action": "Fast Attack Speed"
            },
            {
              "key": "Num 4",
              "action": "无限二段跳 (Infinite Double Jumps)"
            },
            {
              "key": "Num 8",
              "action": "设置玩家速度 (Set Player Speed)"
            },
            {
              "key": "Num 9",
              "action": "设置游戏速度 (Set Game Speed)"
            }
          ]
        },
        {
          "category": "🧩 其他功能 (Other)",
          "items": [
            {
              "key": "Num 1",
              "action": "无敌 (Invincible)"
            },
            {
              "key": "Num 2",
              "action": "Infinite Soul"
            },
            {
              "key": "Num 5",
              "action": "Infinite Dashes"
            },
            {
              "key": "Num 6",
              "action": "Infinite Geo"
            },
            {
              "key": "Num 7",
              "action": "Geo Multiplier"
            },
            {
              "key": "Ctrl+Num 1",
              "action": "Edit Charm Slots"
            }
          ]
        }
      ],
      "source": "trainers.json"
    },
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-03",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "22529139",
    "steamBuildUpdatedAt": "2026-03-27T07:37:27Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "Hollow Knight Modding API",
      "url": "https://github.com/hk-modding/api"
    },
    "radarAdvice": {
      "zh-CN": "Modding API 按具体游戏版本发布，游戏更新后先等 API 出对应新版再玩 Mod。",
      "en": "The Modding API targets a specific game version; after an update, wait for a matching API release."
    },
    "radarSummary": "Steam 公共分支最近一次更新在 2026-03-27（build 22529139），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "Modding API 按具体游戏版本发布，游戏更新后先等 API 出对应新版再玩 Mod。",
    "latestSteamPatch": "Patch Version 1.5.12620 Now Live",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1828441623103525"
  },
  {
    "id": "slay-the-spire",
    "rank": 100,
    "title": "Slay the Spire",
    "titles": {
      "en": "Slay the Spire",
      "zh-CN": "杀戮尖塔",
      "zh-TW": "杀戮尖塔",
      "ja": "Slay the Spire",
      "ko": "Slay the Spire",
      "ru": "Slay the Spire",
      "de": "Slay the Spire",
      "es": "Slay the Spire"
    },
    "aliases": [
      "杀戮尖塔"
    ],
    "developer": "MegaCrit",
    "releaseYear": 2019,
    "genre": "Roguelike Deckbuilder",
    "steamRating": "97% Overwhelmingly Positive",
    "hasConsole": false,
    "consoleShortcut": "~ (通过 ModTheSpire + BaseMod 唤出终端)",
    "consoleEnableGuide": {
      "zh-CN": "在 Steam 创意工坊订阅 ModTheSpire 与 BaseMod，用 ModTheSpire 启动游戏。先在游戏内的 BaseMod 配置里把 Console（控制台）选项打开，然后按 `（反引号/波浪号）键即可呼出文本控制台。",
      "en": "Subscribe to ModTheSpire and BaseMod on the Steam Workshop, then launch the game through ModTheSpire. First turn on the Console option in BaseMod's in-game mod config, then press ` (the backtick/tilde key) to open the text console."
    },
    "popularCommands": [
      {
        "name": {
          "zh-CN": "增加 999 金币 (Add 999 Gold)",
          "en": "Add 999 Gold"
        },
        "command": "gold add 999",
        "desc": "给玩家增加 999 金币，可用于在商店购买更多物品。",
        "source": "https://github.com/daviscook477/BaseMod/wiki/Console"
      }
    ],
    "hasMods": true,
    "modInstallPath": "Slay the Spire\\Mods",
    "mustHaveMods": [],
    "hasTrainer": false,
    "trainerHotkeys": [],
    "consoleCategories": [
      {
        "category": "👑 BaseMod 爬塔控制台指令 (Console Cheats)",
        "commands": [
          {
            "name": {
              "zh-CN": "增加 999 金币 (Add 999 Gold)",
              "en": "Add 999 Gold"
            },
            "code": "gold add 999",
            "desc": "给玩家增加 999 金币，可用于在商店购买更多物品。",
            "id": "slay-the-spire_cmd_1",
            "syntax_type": "unity_dev",
            "framework_required": "ModTheSpire + BaseMod",
            "source": "https://github.com/daviscook477/BaseMod/wiki/Console"
          },
          {
            "name": {
              "zh-CN": "永久增加 50 点生命上限",
              "en": "Add Max HP 50"
            },
            "code": "maxhp add 50",
            "desc": "永久提升 50 点生命上限。",
            "id": "slay-the-spire_cmd_5",
            "syntax_type": "unity_dev",
            "framework_required": "ModTheSpire + BaseMod",
            "source": "https://github.com/daviscook477/BaseMod/wiki/Console"
          }
        ]
      }
    ],
    "curatedMods": [
      {
        "id": "basemod-spire",
        "title": "BaseMod",
        "author": "daviscook477",
        "category": "核心前置 (Core Engine)",
        "desc": "为尖塔提供控制台、自定义角色与卡牌加载的基石框架。",
        "dependencies": [
          "ModTheSpire"
        ],
        "installPath": "SlayTheSpire\\mods\\BaseMod.jar",
        "installSteps": [
          "1. 在 Steam 创意工坊订阅 BaseMod；",
          "2. 启动时勾选启用即可。"
        ],
        "nexusUrl": "https://github.com/daviscook477/BaseMod",
        "version": "5.5.0",
        "downloadUrl": "https://github.com/daviscook477/BaseMod/releases/download/v5.5.0/BaseMod.jar",
        "downloadFilename": "BaseMod.jar",
        "isDirect": true
      },
      {
        "id": "downfall-expansion",
        "title": "Downfall",
        "author": "Table 9 Studio",
        "category": "全新拓展 (Full Expansion)",
        "desc": "大型扩展模组：新增第五位角色 The Hermit，以及包含 7 个反派角色的全新 Downfall 模式，并带来大量新卡牌、遗物与药水。",
        "dependencies": [
          "BaseMod",
          "ModTheSpire"
        ],
        "installPath": "SlayTheSpire\\mods\\Downfall.jar",
        "installSteps": [
          "1. 创意工坊订阅或放入 mods 目录；",
          "2. 主菜单选择 Downfall 模式即可体验反派角色。"
        ],
        "nexusUrl": "https://store.steampowered.com/app/1865780/Downfall/",
        "version": "6.0",
        "isDirect": false
      }
    ],
    "communityReviews": [],
    "steamAppId": 646570,
    "headerImage": "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/646570/header.jpg",
    "trainerInfo": {},
    "verifiedPatch": "未实测",
    "radarSecretCode": "老L单机888",
    "lastUpdated": "2026-09-02",
    "heatTier": "emerald",
    "compatibilityStatus": "green",
    "radarReason": "quiet",
    "radarStatusText": "🟢 近 14 天无更新",
    "steamBuildId": "10180494",
    "steamBuildUpdatedAt": "2022-12-20T00:56:37Z",
    "steamLastChecked": "2026-12-05T10:17:04Z",
    "radarFramework": {
      "name": "ModTheSpire",
      "url": "https://github.com/kiooeht/ModTheSpire"
    },
    "radarAdvice": null,
    "radarSummary": "Steam 公共分支最近一次更新在 2022-12-20（build 10180494），近 14 天没有新版本。",
    "radarRiskTitle": "💡 近 14 天无更新",
    "radarRiskDesc": "游戏更新后，依赖框架的 Mod 和修改器可能要等作者适配；想稳妥可在 Steam 属性里把自动更新改成「仅在启动时更新」，并先备份存档。",
    "latestSteamPatch": "The Neowsletter - October 2026",
    "latestSteamPatchUrl": "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1847920302236890"
  }
];

window.GAMES_DATABASE = window.GAMES_DATA;
