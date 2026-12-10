(function () {
  function dmChannelSearch(query) {
    return (
      "https://www.youtube.com/@DavidMiao-%E8%8B%97%E6%8C%AF/search?query=" +
      encodeURIComponent(query)
    );
  }

  function ytSearch(query) {
    return (
      "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(query)
    );
  }

  function makeVideos(dmTopic, ytTopic, sciTopic, hint, embeds) {
    return {
      embeds: Array.isArray(embeds) ? embeds : [],
      davidMiaoChannelSearchUrl: dmChannelSearch(dmTopic),
      davidMiaoYouTubeSearchUrl: ytSearch("金剛熊說康復 " + ytTopic),
      scienceDemoSearchUrl: ytSearch(sciTopic),
      searchHint: hint
    };
  }

  window.WORKOUT_DATA = {
    meta: {
      title: "金剛熊康復 × 實證科學 週一～五 PPLUL ＋ 週六爆發拳擊系統",
      subtitle:
        "以 David Miao（苗振）呼吸、腹內壓與關節對位為核心，結合週一～五科學增肌 PPLUL、週六爆發力拳擊 HIIT 與骨盆底肌/性功能專項訓練",
      channelUrl: "https://www.youtube.com/@DavidMiao-%E8%8B%97%E6%8C%AF",
      playlistsUrl:
        "https://www.youtube.com/@DavidMiao-%E8%8B%97%E6%8C%AF/playlists",
      weeklySplitOverview: [
        {
          day: "週一",
          code: "PUSH",
          label: "Day 1｜推日（胸、前中三角、三頭）",
          duration: "約 80 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週二",
          code: "PULL",
          label: "Day 2｜拉日（背闊、中上背、後三角、二頭）",
          duration: "約 80 分鐘",
          extra: "性功能專項 10 分鐘（髖骨盆活化）"
        },
        {
          day: "週三",
          code: "LEGS",
          label: "Day 3｜腿日 A（股四頭主導＋下肢整合）",
          duration: "約 85 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週四",
          code: "UPPER",
          label: "Day 4｜上肢綜合日（胸背平衡＋手臂超級組）",
          duration: "約 80 分鐘",
          extra: "性功能專項 10 分鐘（髖骨盆活化）"
        },
        {
          day: "週五",
          code: "LOWER",
          label: "Day 5｜腿日 B（臀腿後側鏈＋單邊穩定）",
          duration: "約 85 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週六",
          code: "BOXING",
          label: "Day 6｜爆發力高強度間歇拳擊（Boxing HIIT）",
          duration: "35–40 分鐘",
          extra: "拳擊 15m ＋ 髖骨盆 10m ＋ 滾筒釋放 10m"
        },
        {
          day: "週日",
          code: "REST",
          label: "完全休息日（副交感恢復＋血管微循環）",
          duration: "20–25 分鐘",
          extra: "Zone 2 快走 20–25 分鐘＋睡前 5 分鐘呼吸"
        }
      ]
    },

    equipment: [
      {
        id: "eq-db25",
        name: "25kg 可調式啞鈴 × 2（可變槓鈴組）",
        spec: "單手最高 25kg / 接桿變身最高 ~50kg 槓鈴",
        roles: [
          "上肢主項臥推、划船、肩推主力負重",
          "接成槓鈴後執行 RDL、槓鈴臀推、俯身划船與前架深蹲，突破單手握力與負重天花板"
        ],
        tip: "槓鈴模式下注意接桿鎖扣安全；常態維持 1.5–2.5 秒有煞車離心即可，只有當下肢已逼近 50kg 上限太輕封頂時，才把「45kg 彈力帶複合阻力」或「3–4 秒慢離心＋底部暫停」當作破限工具拿出來用。"
      },
      {
        id: "eq-db6",
        name: "6kg 可調式啞鈴 × 2",
        spec: "輕重量微調主力（2–6kg 級距）",
        roles: [
          "嚴格啞鈴側平舉、胸靠後束飛鳥、肩袖外旋暖身",
          "動作技術修正、疲勞時降重遞減（Drop Set）"
        ],
        tip: "三角肌中束與後束極易被斜方肌上束代償，用 6kg 級距精準微調反而比硬拿大重量長更快。"
      },
      {
        id: "eq-bench",
        name: "可調式健身椅 ＋ 牧師板",
        spec: "平板 / 30° / 45° / 75° 斜角 ＋ 二頭孤立墊",
        roles: [
          "30° 上斜臥推與飛鳥、45° 胸靠划船（卸除下背剪力）",
          "45° 上斜啞鈴彎舉（最大長肌長度拉伸）＋ 牧師板單臂彎舉（鎖定肩部防借力）"
        ],
        tip: "斜背角度決定刺激分區與關節安全：上胸用 30°、胸靠划船用 45°、高上斜肩推用 75°（勿完全 90° 垂直，減少腰椎反弓）。"
      },
      {
        id: "eq-band45",
        name: "45kg 彈力帶",
        spec: "漸進張力與垂直拉/水平拉補充器材",
        roles: [
          "解決居家沒有龍門架滑輪的痛點：直臂下壓、面拉、三頭下壓、帕洛夫抗旋轉",
          "腳踩彈力帶疊加在槓鈴 RDL 或伏地挺身上，突破 50kg 負荷上限"
        ],
        tip: "可將彈力帶繞過穩固門框上方門錨或高處橫樑；每次使用前檢查橡膠有無白化裂痕。"
      },
      {
        id: "eq-gluteloop",
        name: "翹臀圈（環狀彈力帶）",
        spec: "髖外旋與臀中肌神經活化",
        roles: [
          "深蹲前熱身建立髖外旋張力，防止膝蓋內扣（Knee Valgus）",
          "套在膝上執行槓鈴臀推與單腿臀橋，讓臀大肌與臀中肌同步高徵召"
        ],
        tip: "重點不是硬撐開彈力帶，而是保持膝蓋對齊第二、三腳趾，配合足底三點抓地。"
      },
      {
        id: "eq-pushup",
        name: "伏地挺身握把",
        spec: "手腕中立位 ＋ 加深下放行程",
        roles: [
          "解放腕關節背屈壓力，對電腦族非常友善",
          "增加底部下降深度（Deficit），完美執行科學「拉伸介導肥大（SMH）」"
        ],
        tip: "握把微微內八約 15–20° 擺放，讓手肘自然呈 45° 箭頭軌跡貼近肋骨。"
      },
      {
        id: "eq-roller",
        name: "按摩滾筒（Foam Roller）",
        spec: "大肌群與胸椎活動度解鎖",
        roles: [
          "練胸/練肩前胸椎伸展，解鎖肋骨與胸廓活動度",
          "放鬆闊背肌、臀肌、股四頭與髂脛束周邊筋膜（滾動時全程配合慢吐氣）"
        ],
        tip: "不要直接滾壓腰椎骨頭！停在痠痛激痛點時深吸氣、慢吐氣 3–4 個循環，讓神經系統主動降張力。"
      },
      {
        id: "eq-singleball",
        name: "單按摩球",
        spec: "深層激痛點與足底三點喚醒",
        roles: [
          "練腿前滾壓足底筋膜（大腳趾球、小腳趾球、腳跟三角），瞬間提升深蹲與硬舉穩定度",
          "放鬆胸小肌（鎖骨下方窩）與臀中肌/梨狀肌，消除圓肩與假性坐骨緊繃"
        ],
        tip: "按壓時疼痛感維持在 6/10 分即可，過度刺痛會引發肌肉保護性痙攣。"
      },
      {
        id: "eq-doubleball",
        name: "雙按摩球（花生球）",
        spec: "脊椎兩側豎脊肌與胸椎節段鬆動",
        roles: [
          "完美閃過脊椎棘突，精準按壓胸椎 T4–T10 兩側僵硬肌群",
          "改善辦公久坐造成的駝背與臥推/肩推肩胛卡頓"
        ],
        tip: "雙手抱胸或輕抱頭，配合吸氣胸廓打開、吐氣身體微微後仰鬆動 1 個胸椎節段。"
      },
      {
        id: "eq-mat",
        name: "瑜珈墊",
        spec: "地板核心、呼吸與骨盆底肌基地",
        roles: [
          "死蟲式、側棒式、臀橋、嬰兒式與反向凱格爾訓練",
          "提供穩定防滑表面，並保護脊椎與膝關節（半跪姿伸展）"
        ],
        tip: "做啞鈴臥推或深蹲時，雙腳建議踩在實地或薄硬墊上，避免太軟的墊子影響足底三點發力回饋。"
      },
      {
        id: "eq-chair",
        name: "普通椅子",
        spec: "居家隱藏版康復神器",
        roles: [
          "90-90 靠椅橫膈膜–盆底肌呼吸（小腿平放椅面，腰椎自動歸位中立）",
          "保加利亞分腿蹲後腳支撐、單腿抬腳臀橋支撐"
        ],
        tip: "做保加利亞分腿蹲時，椅子靠牆放置更穩固，不會因後腳施力而滑動。"
      }
    ],

    corePrinciples: [
      {
        id: "prin-breath",
        badge: "金剛熊康復核心 #1",
        title: "360° 腹內壓（IAP）與橫膈膜–盆底肌活塞系統",
        summary:
          "苗振（David Miao）強調：「訓練不懂呼吸等於內傷。」真正的核心穩定不是死命收腹提肛或胸式大口悶氣，而是讓橫膈膜與盆底肌像上下對稱的活塞同步運作。",
        points: [
          "吸氣階段：用鼻緩慢吸氣，感受橫膈膜向下沉、下肋骨向左右與後背 360° 擴張，此時腹腔壓力柔和建立，盆底肌應自然向下微展放鬆（切忌憋氣硬頂或死夾屁股）。",
          "吐氣發力階段：發力推/拉時經嘴或微閉唇均勻吐氣（或重負荷時先維持 360° 腔壓過黏滯點再吐氣），肋骨自然下沉收納不外翻，腹橫肌與盆底肌順勢向上回彈承托。",
          "足底三點支撐（Tripod Foot）：站姿動作務必讓「大腳趾球、小腳趾球、腳跟」三點平均抓地，足底穩定才能讓力量從地板經核心向上傳導。"
        ],
        videos: makeVideos(
          "呼吸入門 腹內壓",
          "呼吸 腹內壓 橫膈膜",
          "Squat University 360 breathing bracing",
          "搜尋「金剛熊說康復 呼吸入門」或「肋骨外翻 核心力線」",
          [
            {
              id: "bNDy6eCz_Sg",
              label: "金剛熊：推胸與呼吸應用",
              author: "David Miao | 金剛熊說康復",
              title: "坐姿推胸之前，呼吸的應用相當重要"
            },
            {
              id: "3J1UW-DU0u4",
              label: "金剛熊：足底與核心收緊",
              author: "David Miao | 金剛熊說康復",
              title: "別再死磕卷腹了！壓住大腳趾輕鬆解決肋骨外翻"
            }
          ]
        )
      },
      {
        id: "prin-scapula",
        badge: "金剛熊康復核心 #2",
        title: "拒絕「死夾肩胛骨」× 動態肩肱節律與骨盆正位",
        summary:
          "傳統健身常誤教臥推或划船全程「死夾肩胛骨」，David Miao 指出這會鎖死胸廓活動度、壓迫肩峰下空間，導致越推肩膀越痛。",
        points: [
          "推舉類（臥推/肩推）：肩胛骨應是「穩定且能順應胸廓滑動」的。下放時讓肩胛微幅後縮並保持下沉（遠離耳朵），推起頂峰允許胸廓與肩胛自然前引完成發力。",
          "肩胛平面（Scapular Plane）：做肩推與側平舉時，手肘永遠位於身體前方約 25–30° 夾角，而非純粹往正兩側張開 180°，可大幅降低肩夾擠風險。",
          "肋骨對位骨盆：任何動作若出現「肋骨往前頂飛出（肋骨外翻）＋下背反弓」，代表腹內壓漏氣，必須立刻減輕重量並用吐氣將肋骨收回骨盆正上方。"
        ],
        videos: makeVideos(
          "臥推 肩胛骨 呼吸",
          "臥推 死夾肩胛骨 胸廓",
          "Jeff Nippard bench press shoulder health scapular",
          "搜尋「金剛熊說康復 臥推 肩胛骨」",
          [
            {
              id: "tVVdBdFUEjU",
              label: "金剛熊：拒絕死夾肩胛骨",
              author: "David Miao | 金剛熊說康復",
              title: "臥推越重肩膀越痛？死夾肩胛骨反而毀了你的肩關節！"
            },
            {
              id: "L2EZn2Ps_R8",
              label: "金剛熊：前鋸肌肩胛滑動",
              author: "David Miao | 金剛熊說康復",
              title: "前鋸肌的主要功能，你知道是什麼嗎？"
            }
          ]
        )
      },
      {
        id: "prin-science",
        badge: "實證科學增肌 #3",
        title: "拉伸介導肥大（SMH）× 聰明離心與爆發意圖 × RIR 管理",
        summary:
          "結合現代肌肥大實證共識：常態訓練追求「下放有煞車、不拖戲（1.5–2.5 秒），底部不彈跳，向上帶著爆發意圖推／拉」，把高徵召的有效次數穩穩推進目標 RIR 1–2。",
        points: [
          "長肌長度（Stretch-Mediated Hypertrophy）：研究證明肌肉在「被完全拉長的位置」承受張力能產生更強的機械張力訊號（如 45° 上斜彎舉、過頭三頭屈伸、伏地挺身握把深下放、RDL 髖折疊底部）。",
          "常態標準節奏（如 2-1-X-0）：下放有煞車、不拖戲（1.5–2.5 秒），底部微停不彈跳消除慣性，向上「X」帶著爆發意圖推／拉（最大化徵召高閾值運動單位），把組數穩穩推進目標 RIR 1–2。",
          "「3–4 秒慢離心」是工具、不是每組教條：每組硬拖慢離心容易累積過多代謝疲勞、偷走後段有效次數；只有當「動作失控想修軌跡」或「居家 25kg/50kg 已經太輕封頂」時，才把 3–4 秒慢離心拿出來當工具用。",
          "RIR（保留次數）精準控管：主項複合動作留 RIR 1–2（感覺還能做 1–2 下標準動作）；孤立單關節動作（側平舉、彎舉、下壓）可推至 RIR 0–1。"
        ],
        videos: makeVideos(
          "肌肥大 發力",
          "上斜彎舉 側平舉 發力",
          "Jeff Nippard stretch mediated hypertrophy",
          "搜尋「Jeff Nippard stretch mediated hypertrophy」與「金剛熊說康復 發力」",
          [
            {
              id: "xGMqmmn5Z7Q",
              label: "科學實證：最佳上斜角度",
              author: "Jeff Nippard",
              title: "I Found The Best Incline For The Upper Chest"
            },
            {
              id: "HeovYNoZDRg",
              label: "科學實證：長肌長度側平舉",
              author: "Jeff Nippard",
              title: "A Better Way To Do Lateral Raises"
            }
          ]
        )
      },
      {
        id: "prin-load",
        badge: "負荷調整鐵則 #4",
        title: "金剛熊「品質閘門」× 科學雙重漸進 4 階調整法",
        summary:
          "這是本系統最關鍵的重量調整規則：**呼吸與關節對位永遠優先於重量數字**。只有在內壓穩定的前提下才允許漸進超負荷。",
        points: [
          "第 1 階（品質閘門檢查）：若出現「憋氣臉漲紅、肋骨外翻、聳肩、膝內扣、骨盆底有下墜/緊繃感」，即使舉得起來也屬於「超負荷代償」，必須立刻退回降重 10–20% 或先做 2 組呼吸整合，必要時才短暫把「3–4 秒慢離心」當成修軌跡工具使用。",
          "第 2 階（雙重漸進 Double Progression）：固定重量先衝次數。當該動作所有組數都能在目標 RIR 內做滿目標次數上限（例如 4×8–12 都做到 12 下且姿勢滿分），下次訓練才加 1–2.5kg。",
          "第 3 階（封頂破限工具箱）：常態訓練維持 1.5–2.5 秒有煞車離心即可；只有當重量跨距過大，或居家 25kg/50kg 已經太輕封頂時，才把：(1) 3–4 秒慢離心、(2) 底部暫停 1–2 秒、(3) 疊加 45kg 彈力帶、(4) 改成單邊（如保加利亞分腿蹲/單腿 RDL）拿出來當工具用。",
          "第 4 階（週一～五連練減量觀察窗 Deload）：因 PPLUL 採週一至週五連練 5 天，建議每 4–5 週主動檢視睡眠品質與關節恢復度；若出現疲勞累積，執行 1 週減量（組數減半、重量 70%、RIR 3–4）。"
        ],
        videos: makeVideos(
          "負荷 呼吸 損傷",
          "大重量 盆底肌 呼吸",
          "Renaissance Periodization double progression RIR",
          "搜尋「金剛熊說康復 盆底肌 負荷」與「改善肋骨外翻」",
          [
            {
              id: "exZXpneZqNI",
              label: "金剛熊：深蹲硬拉與盆底肌",
              author: "David Miao | 金剛熊說康復",
              title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
            },
            {
              id: "cbHpVn_rAow",
              label: "金剛熊：改善肋骨外翻",
              author: "David Miao | 金剛熊說康復",
              title: "真正改善肋骨外翻的方法"
            }
          ]
        )
      }
    ],

    schedule: {
      summary:
        "針對您「平常 19:00 下班到家」的生活型態，安排睡眠品質最高、胃腸零負擔且能兼顧皮質醇與體溫下降節律的兩套晚間實戰時間表：",
      plans: [
        {
          id: "plan-a",
          name: "方案 A｜強烈推薦（19:15 黃金開練 → 練後正餐 → 23:15 熟睡）",
          badge: "最佳睡眠與消化節奏",
          whyBest:
            "剛下班吃大餐再等消化 90 分鐘，會把開練時間拖到 20:30 之後，導致交感神經亢奮延後入睡。改在 18:15 下班前吃一份輕碳水，19:00 到家換裝直接開練，20:35 收操洗溫水澡、21:00 吃練後正餐，讓核心體溫在 23:00 自然下降，獲得最高品質深層睡眠與生長激素分泌。",
          items: [
            {
              time: "18:00–18:15",
              phase: "練前充能（公司/通勤前）",
              title: "好消化碳水 ＋ 輕蛋白小點",
              detail:
                "香蕉 1 根＋無糖豆漿 300ml，或地瓜 150g＋茶葉蛋 1 顆，補充足夠肝醣且胃部在 19:00 前已排空。"
            },
            {
              time: "19:00–19:15",
              phase: "到家切換",
              title: "換裝、補水 300ml、器材就位",
              detail:
                "放下工作訊息，將手機切勿擾/飛行模式，喝 300ml 溫開水（可加少許海鹽維持神經傳導），備好當日啞鈴與滾筒。"
            },
            {
              time: "19:15–20:35",
              phase: "主訓練（約 75–85 分鐘）",
              title: "10 分鐘滾筒呼吸啟動 ＋ 60 分鐘高質重訓 ＋ 5 分鐘降壓收操",
              detail:
                "品質優先！前 10 分鐘先用花生球與 90-90 呼吸重置久坐僵硬；主訓練保持腹內壓、1.5–2.5 秒有煞車下放、底部不彈跳並帶著爆發意圖推拉推進目標 RIR 1–2；最後 5 分鐘用慢吐氣把心率降下來。"
            },
            {
              time: "20:35–20:55",
              phase: "衛浴修復",
              title: "溫熱水淋浴（約 38–40°C）",
              detail:
                "先沖肩頸與下背舒緩肌張力；洗完澡身體散熱過程正好啟動晚間副交感神經。"
            },
            {
              time: "20:55–21:30",
              phase: "練後黃金正餐",
              title: "優質蛋白質 35–45g ＋ 適量複合碳水 ＋ 蔬菜",
              detail:
                "例：雞胸/鮭魚/瘦牛 180g ＋ 白飯或糙米 1 碗 ＋ 深色青菜 ＋ 橄欖油拌炒。練後胰島素敏感度極高，營養優先送入肌肉而非囤積脂肪。"
            },
            {
              time: "21:30–22:45",
              phase: "休閒放鬆",
              title: "低藍光娛樂、閱讀、伸展或陪伴家人",
              detail:
                "避免高刺激競技遊戲或工作郵件；此時可補充水分但 22:30 後小口啜飲即可，避免夜尿打斷睡眠。"
            },
            {
              time: "22:45–23:05",
              phase: "睡前儀式（每日必做 5 分鐘）",
              title: "90-90 呼吸 ＋ 盆底肌彈性訓練（性功能專項）",
              detail:
                "關暗室內燈光，在瑜珈墊與普通椅子上完成 5 分鐘慢吸慢吐＋雙模式凱格爾，既強化性功能又直接把神經切進睡眠模式。"
            },
            {
              time: "23:15–07:00",
              phase: "深度修復睡眠（7.5–8 小時）",
              title: "肌肥大合成與荷爾蒙修復黃金期",
              detail:
                "研究顯示睡滿 7.5 小時以上者，睪固酮分泌、胰島素敏感度與隔日訓練表現顯著優於睡不到 6 小時者。"
            }
          ]
        },
        {
          id: "plan-b",
          name: "方案 B｜加班/極餓備用（19:00 吃七分飽 → 20:15 開練 → 23:30 睡）",
          badge: "防胃食道逆流預案",
          whyBest:
            "若當天工作太忙沒吃到 18:15 輕食、19:00 餓到發慌，千萬別硬扛也別吃飽馬上練（容易腹內壓頂胃、影響橫膈膜下沉）。改採「七分飽低脂晚餐 → 消化 60–75 分鐘 → 20:15 開練」。",
          items: [
            {
              time: "19:00–19:25",
              phase: "到家先吃七分飽",
              title: "低脂好消化正餐（避開高油炸物）",
              detail:
                "例：清蒸魚或雞胸肉 ＋ 1 碗白飯 ＋ 燙青菜，油脂減半以加快胃排空速度。"
            },
            {
              time: "19:25–20:15",
              phase: "消化與休閒切換",
              title: "處理家務、看影片放鬆、或輕度散步",
              detail:
                "讓胃部至少排空 50–60 分鐘，期間先用手機瀏覽今日課表的呼吸與組數設定。"
            },
            {
              time: "20:15–21:35",
              phase: "主訓練（約 75–80 分鐘）",
              title: "完整 PPLUL 訓練 ＋ 結尾 5 分鐘慢吐氣降心率",
              detail:
                "晚上訓練較晚時，結尾務必做 3–5 分鐘「吸 4 秒、吐 6–8 秒」收操，避免亢奮影響入睡。"
            },
            {
              time: "21:35–22:00",
              phase: "淋浴 ＋ 練後輕修復",
              title: "溫水澡 ＋ 乳清蛋白/無糖豆漿＋少量水果",
              detail:
                "因 19:00 已吃過正餐，練後只需補 25–30g 好吸收蛋白＋小根香蕉，不增加睡前消化負擔。"
            },
            {
              time: "22:00–23:10",
              phase: "放鬆 ＋ 睡前 5 分鐘盆底肌呼吸",
              title: "遠離強藍光 → 23:00 完成盆底肌彈性呼吸",
              detail:
                "若週二/六排此方案，可把 10 分鐘髖骨盆專項移到淋浴前或週四補做。"
            },
            {
              time: "23:30–07:15",
              phase: "睡眠恢復",
              title: "目標維持至少 7.5 小時睡眠",
              detail: "睡前臥室保持涼爽（約 22–24°C）與全暗。"
            }
          ]
        },
        {
          id: "plan-weekend",
          name: "週末最佳化安排（週六白天爆發力拳擊 HIIT ＋ 週日 Zone 2 完全恢復）",
          badge: "零干擾極化心肺與性功能修復",
          whyBest:
            "週一～週五連練 5 天 PPLUL 後，週六改為白天（建議 10:00–17:30，避開睡前 3 小時高交感亢奮）執行 15 分鐘無跑跳爆發力拳擊 HIIT，接續 10 分鐘髖骨盆活化與 10 分鐘滾筒全身釋放；週日則徹底遠離高強度，僅以 20–25 分鐘 Zone 2 快走拉高一氧化氮（NO）與清除中樞神經疲勞。",
          items: [
            {
              time: "週六 10:00–17:30（任選 40 分鐘）",
              phase: "週六｜爆發拳擊 ＋ 釋放",
              title: "Day 6 拳擊 HIIT（15 分）＋ 髖骨盆專項（10 分）＋ 滾筒/花生球全身放鬆（10 分）",
              detail:
                "建議安排在週六白天或傍晚 18:00 前！拳擊結束體溫升高時直接接青蛙式、半跪髖屈肌與滾筒放鬆，排酸與開髖效果最好，且完全不影響週六晚間深層睡眠。"
            },
            {
              time: "週六 19:00–22:45",
              phase: "週六晚間修復",
              title: "高品質蛋白質與天然抗發炎晚餐 ＋ 休閒放鬆",
              detail:
                "推薦鮭魚、深色蔬菜、堅果與西瓜/甜菜根（富含瓜胺酸與硝酸鹽，助血管擴張與微循環），22:50 執行睡前 5 分鐘 90-90 盆底肌呼吸。"
            },
            {
              time: "週日 16:00–20:30（任選 25 分鐘）",
              phase: "週日｜完全休息與 Zone 2",
              title: "戶外或居家 Zone 2 快走 20–25 分鐘（心率 120–135 bpm）",
              detail:
                "與週六高強度拳擊形成「極化心肺搭配（Polarized Training）」。保持能完整講話但微喘的強度，專注足底三點推進與鬆肩自然擺臂。"
            },
            {
              time: "週日 22:50–23:15",
              phase: "迎戰週一 Push 日",
              title: "5 分鐘 90-90 盆底肌彈性呼吸 → 23:15 早睡蓄能",
              detail:
                "守住 7.5–8 小時睡眠，讓週一到週五的 5 天連練在最高荷爾蒙與神經恢復狀態下啟動。"
            }
          ]
        }
      ],
      fiveRules: [
        {
          title: "蛋白質與總熱量底線",
          detail:
            "每日蛋白質目標為「體重(kg) × 1.6–2.0g」（例：70kg 約 115–140g/天），平均分配在 3–4 餐；增肌期熱量微盈餘 +150–250 kcal 即可，避免過量囤脂。"
        },
        {
          title: "咖啡因 14:00 截斷線",
          detail:
            "咖啡因半衰期約 5–7 小時。下班後 19:15 才訓練，切勿在晚上喝高劑量 Pre-workout 或濃咖啡，否則會嚴重破壞深層睡眠。"
        },
        {
          title: "練後溫水澡，忌冰水直沖",
          detail:
            "溫熱水澡能擴張末梢血管幫助散熱、降低核心體溫，誘導褪黑激素分泌；睡前洗冷水澡反而會刺激腎上腺素上升。"
        },
        {
          title: "水分與電解質分配",
          detail:
            "全天目標體重 × 35–40ml，重點在白天與訓練中喝完 85%；22:00 後改小口啜飲，守住連續不中斷的 7.5 小時睡眠。"
        },
        {
          title: "練後 5 分鐘副交感切換",
          detail:
            "每次重訓完做完 5 分鐘「吸 4 秒、吐 6–8 秒」，能加速把交感神經（戰逃模式）切回副交感神經（消化與合成模式）。"
        }
      ]
    },

    days: [
      {
        id: "day-1",
        code: "PUSH",
        title: "Day 1｜推日（胸、前中三角、三頭）",
        subtitle: "胸廓解鎖 × 動態肩胛推舉 × 三頭長頭極致拉伸",
        recommendedDay: "週一 19:15–20:35",
        estimatedMinutes: 80,
        focusMuscles: ["上胸與胸大肌中束", "前/中三角肌", "肱三頭肌（長頭＋外側頭）"],
        prepRoutine: [
          {
            name: "雙按摩球胸椎鬆動 ＋ 單球胸小肌放鬆",
            duration: "4 分鐘",
            tools: "雙按摩球 ＋ 單按摩球 ＋ 滾筒",
            detail:
              "先用雙按摩球放在肩胛骨內側的胸椎中段，雙手抱胸，吸氣胸廓打開、吐氣身體微微後仰鬆動 5–6 次；再用單按摩球輕壓鎖骨下外側（胸小肌）各側 45 秒，配合慢吐氣，打開臥推前的胸廓活動度。",
            videos: makeVideos(
              "胸椎 胸小肌 放鬆",
              "胸小肌 雙按摩球 圓肩",
              "thoracic extension peanut ball pectoralis minor release",
              "搜尋「金剛熊說康復 胸小肌 胸椎」",
              [
                {
                  id: "gb3MyYBaeVk",
                  label: "雙球胸椎鬆動示範",
                  author: "Carolina Movement Doc",
                  title: "Thoracic Spine Peanut Mobilization"
                },
                {
                  id: "DnSZipfJ46s",
                  label: "金剛熊：鬆解胸小肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "How to Address Pectoralis Minor Tightness？如何鬆解胸小肌？"
                }
              ]
            )
          },
          {
            name: "靠椅 90-90 橫膈膜呼吸重置",
            duration: "2 分鐘",
            tools: "普通椅子 ＋ 瑜珈墊",
            detail:
              "仰躺將雙小腿置於普通椅子上（髖膝呈 90°），雙手輕放側下肋。鼻吸 4 秒讓肋骨向兩側與地面貼合，嘴吐 6 秒感受肋骨下沉收納、腰部輕貼瑜珈墊，完成 6 個完整循環。",
            videos: makeVideos(
              "90-90 呼吸 肋骨外翻",
              "90 90 呼吸 肋骨",
              "90-90 breathing drill PRI ribcage",
              "搜尋「金剛熊說康復 肋骨外翻 呼吸」",
              [
                {
                  id: "AnvRX080sR4",
                  label: "90-90 呼吸動作示範",
                  author: "Athletic Edge Physical Therapy",
                  title: "90/90 Wall Breathing"
                },
                {
                  id: "cbHpVn_rAow",
                  label: "金剛熊：改善肋骨外翻",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正改善肋骨外翻的方法"
                }
              ]
            )
          },
          {
            name: "彈力帶肩袖外旋 ＋ 前鋸肌出拳激活",
            duration: "3 分鐘",
            tools: "彈力帶（或 2–3kg 輕啞鈴）",
            detail:
              "手肘夾於身側做彈力帶外旋 2×12 下，接著做 10 下標準前鋸肌推牆/站姿前推（把肩胛骨往前滑出包住肋骨），建立「動態肩胛滑動」的正確神經軌跡。",
            videos: makeVideos(
              "肩胛骨 前鋸肌 呼吸",
              "前鋸肌 肩胛穩定",
              "band external rotation wall slide serratus",
              "搜尋「金剛熊說康復 肩胛穩定 前鋸肌」",
              [
                {
                  id: "7DqYesMRkzU",
                  label: "彈力帶肩外旋示範",
                  author: "Proformance Sports Rehab & Nutrition",
                  title: "Shoulder External Rotation with Band"
                },
                {
                  id: "L2EZn2Ps_R8",
                  label: "金剛熊：前鋸肌功能",
                  author: "David Miao | 金剛熊說康復",
                  title: "前鋸肌的主要功能，你知道是什麼嗎？"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d1-incline-press",
            name: "30° 上斜啞鈴臥推",
            enName: "30° Incline Dumbbell Press",
            equipment: "25kg 可調式啞鈴 × 2 ＋ 健身椅（調至 30°）",
            targetMuscles: ["上胸大肌（鎖骨頭）", "前三角肌", "肱三頭肌"],
            sets: 4,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 135,
            tempo: "2-1-X-0",
            whyHighROI:
              "30° 斜角比 45° 更能集中刺激上胸且減少前三角代償；啞鈴允許手腕與手肘自由微調軌跡，且底部能帶來比槓鈴更深的胸大肌拉伸（SMH）。",
            davidMiaoBreathing:
              "下放前於頂端深吸氣，讓氣沉入胸廓側後方與腹腔（360° 撐開），保持穩定腔壓有煞車、不拖戲地控制 1.5–2.5 秒下放；從胸大肌最拉伸的底部微停不彈跳，帶著爆發意圖發力推起，過動作中段後順暢吐氣，吐氣時肋骨保持收納不可往上頂飛。",
            setupAndExecution: [
              "健身椅調至 30°（約兩格斜角），雙腳踩穩地面（足底三點抓地），微微向後推凳建立下肢支撐張力。",
              "拒絕「死夾肩胛骨」：上背自然平貼椅背，讓肩胛骨略微後縮並下沉（遠離耳朵），胸骨自然抬高但不刻意狂拱腰。",
              "拳眼微內轉使手肘與軀幹呈約 45°–60° 夾角（箭頭狀而非 T 字 90° 外展）。",
              "有煞車、不拖戲地控制 1.5–2.5 秒下放至啞鈴外側接近上胸/腋前高度，感受胸大肌被充分拉開後微停 0.5–1 秒（底部不彈跳），再帶著爆發意圖朝雙乳頭上方弧線推起（頂峰啞鈴不碰撞，保持胸肌張力）。"
            ],
            commonMistakes: [
              "錯誤：死夾肩胛骨＋過度挺腰頂起肋骨 → 修正：吐氣讓下肋骨微收對齊骨盆，保留肩胛順著胸廓滑動的空間。",
              "錯誤：手肘打開成 90° T 字型導致肩前刺痛 → 修正：主動把手肘往身體斜下方帶成 45°。",
              "錯誤：底部急彈藉力 → 修正：每次都在胸側最深拉伸點停頓 0.5 秒。"
            ],
            loadAdjustment:
              "新手/校正期建議單手 12–16kg 起跳。若下放時肩前側發緊或下背懸空痠痛，立即減重 2–4kg 並重整呼吸。雙重漸進：4 組皆能以標準控制（1.5–2.5 秒有煞車下放、底部不彈跳、向上爆發意圖）做滿 12 下（RIR 1–2）時，下次單手加 2–2.5kg；只有當動作失控想修軌跡，或已達 25kg 太輕封頂時，才啟用「3–4 秒慢離心／底部暫停 2 秒／1.5 次數」破限工具。",
            videos: makeVideos(
              "臥推 呼吸 上胸",
              "臥推 死夾肩胛骨 上胸",
              "Jeff Nippard incline dumbbell press",
              "搜尋「金剛熊說康復 臥推 呼吸」與「上胸 握法」",
              [
                {
                  id: "kmMa07SWcto",
                  label: "金剛熊：精準練大上胸",
                  author: "David Miao | 金剛熊說康復",
                  title: "想精準練大上胸？這樣做啞鈴臥推才有效！"
                },
                {
                  id: "xGMqmmn5Z7Q",
                  label: "動作示範：最佳上斜角度",
                  author: "Jeff Nippard",
                  title: "I Found The Best Incline For The Upper Chest"
                }
              ]
            )
          },
          {
            id: "d1-deficit-pushup",
            name: "伏地挺身握把深層伏地挺身（可加彈力帶）",
            enName: "Deficit Push-Up on Handles",
            equipment: "伏地挺身握把 ＋ 瑜珈墊（進階加 45kg 彈力帶繞背）",
            targetMuscles: ["胸大肌整體", "前鋸肌", "核心抗伸展"],
            sets: 3,
            reps: "10–15",
            rir: "1",
            restSeconds: 105,
            tempo: "2-1-X-0",
            whyHighROI:
              "閉鎖鏈動作讓肩胛骨自由完成完整的前引與回縮（完美契合 David Miao 的肩胛胸廓節律），加上握把增加了額外 6–8 公分的底部拉伸行程，刺激感極強且手腕零壓力。",
            davidMiaoBreathing:
              "準備姿勢先吐氣把下肋骨收進腹腔、骨盆微後傾（不塌腰）；吸氣並有煞車下放 1.5–2.5 秒、底部不彈跳，感受橫膈膜打開與肩胛向內平順滑動；帶著爆發意圖推起並配合均勻吐氣，在頂峰順勢讓前鋸肌把身體多推高 2 公分，撐飽上背。",
            setupAndExecution: [
              "兩個伏地挺身握把略寬於肩，握把微內八約 15°（順應腕肘自然角度）。",
              "雙腳併攏或與肩同寬踩穩，臀部與核心同時維持張力，使耳垂、肩峰、大轉子、外踝呈一直線。",
              "下放時身體略微前傾，讓胸口落到兩握把連線的更下方（深度拉伸胸肌與前側筋膜），停頓 0.5 秒。",
              "推起至手臂伸直後，不聳肩地將肩胛骨微向前推開（Protraction），徹底啟動前鋸肌。"
            ],
            commonMistakes: [
              "錯誤：腰部下塌（骨盆前傾）或頭先掉下去代償行程 → 修正：雙眼看地面前 30 公分，保持後腦勺與上背平齊。",
              "錯誤：只做上半程，沒善用握把深度 → 修正：下放有煞車控制（想修軌跡時才短暫啟用 3–4 秒慢離心工具），讓胸口平穩低於握把高度且底部不彈跳。"
            ],
            loadAdjustment:
              "若自重超過 15 下仍很輕鬆，將 45kg 彈力帶（或先對折/輕阻力段）雙手握住繞過上背做「負重彈力帶伏地挺身」，將雙腳踩上普通椅子變成下斜深層伏地挺身，或暫時啟用 3–4 秒慢離心工具；若第 3 組力竭掉到 8 下以下且塌腰，先改回平地徒手或膝跪姿保持核心不漏氣。",
            videos: makeVideos(
              "伏地挺身 肩胛",
              "伏地挺身 核心 肩痛",
              "Jeff Nippard deficit push up",
              "搜尋「金剛熊說康復 俯臥撐」與「前鋸肌」",
              [
                {
                  id: "Ed38v7kcgXM",
                  label: "動作示範：深層伏地挺身",
                  author: "Ryan McCaffrey",
                  title: "Push-Up vs Deficit Push-Up: What’s the Difference and Why It Matters"
                },
                {
                  id: "IU33-3iecDc",
                  label: "金剛熊：護肘修正解析",
                  author: "David Miao | 金剛熊說康復",
                  title: "每次做完俯臥撐，肘關節都很不舒服？原因就在這！"
                }
              ]
            )
          },
          {
            id: "d1-shoulder-press",
            name: "75° 高上斜坐姿啞鈴肩推（肩胛平面）",
            enName: "75° High-Incline Dumbbell Shoulder Press",
            equipment: "25kg 可調式啞鈴 × 2 ＋ 健身椅（調至 75°）",
            targetMuscles: ["前三角肌", "中三角肌輔助", "上胸輔助"],
            sets: 3,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 120,
            tempo: "2-1-X-0",
            whyHighROI:
              "相比 90° 全垂直椅背，75° 略微後傾能減少胸椎伸展不足者的腰椎反弓代償，同時把軌道置於肩胛平面（向前 30°），兼顧大推力與肩關節長壽。",
            davidMiaoBreathing:
              "推舉前先輕輕吐氣「關肋骨」確認下背貼穩椅墊；吸氣建立 360° 腹壓（注意不可聳肩吸氣！氣往下腹與側肋吸），保持核心撐住帶著爆發意圖推起啞鈴，過頭頂端前段吐氣完成，避免推到最高點時腰部彈離椅背。",
            setupAndExecution: [
              "椅背調至約 75°（垂直再退一格），臀部與上背平貼椅面，雙腳穩踩前方地面。",
              "將啞鈴舉至耳朵前方高度，手肘主動往前收約 30° 進入「肩胛平面」，前臂全程垂直地面。",
              "帶著爆發意圖沿著頭頂斜上方微弧線推舉（非死推往正後方），頂峰手肘保留極微彎曲不鎖死、不聳肩。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放至啞鈴輕觸三角肌上緣高度，底部不彈跳，保持肩關節張力不斷。"
            ],
            commonMistakes: [
              "錯誤：手肘完全往左右兩側打開，導致肩峰擠壓彈響 → 修正：永遠能用餘光看到自己的手肘在前側。",
              "錯誤：重量太重導致腰椎大幅拱起離開椅背 → 修正：立刻降重並加強吐氣鎖肋骨。"
            ],
            loadAdjustment:
              "建議單手 10–14kg 起步。只要在最後 2 下出現「必須拱腰、歪頭或單側聳肩」才能推起，就算達到技術力竭，停止該組；下次維持同重量修順呼吸，待 3×12 皆穩再單手加 2kg。",
            videos: makeVideos(
              "肩推 肩痛 呼吸",
              "肩推 聳肩 軌跡",
              "Squat University overhead press scapular plane",
              "搜尋「金剛熊說康復 肩部訓練 啞鈴握法」",
              [
                {
                  id: "5linCd19u0c",
                  label: "動作示範：坐姿肩推正誤",
                  author: "@BodyHabitDaily",
                  title: "Seated Dumbbell Shoulder Press: Wrong vs Correct"
                },
                {
                  id: "QvWnnrKNBoU",
                  label: "金剛熊：啞鈴握法與肩部",
                  author: "David Miao | 金剛熊說康復",
                  title: "啞鈴握錯了！肩部訓練效果全白費？"
                }
              ]
            )
          },
          {
            id: "d1-lateral-raise",
            name: "嚴格啞鈴側平舉（肩胛平面微傾）",
            enName: "Strict Dumbbell Lateral Raise",
            equipment: "6kg 可調式啞鈴 × 2",
            targetMuscles: ["中三角肌（決定肩膀視覺寬度的核心）"],
            sets: 4,
            reps: "12–16",
            rir: "0–1",
            restSeconds: 70,
            tempo: "2-0-X-1",
            whyHighROI:
              "6kg 可調式啞鈴的黃金主場！側平舉是建立倒三角肩寬最具 CP 值的孤立動作，但只要用甩的就會變成斜方肌訓練。",
            davidMiaoBreathing:
              "採取站姿或坐姿（推薦先坐姿防借力），吸氣讓雙肩下沉、核心穩住；發力舉起時用嘴均勻吐氣，以中三角肌果斷往外側牆壁推遠（不甩腰），讓斜方肌上束完全安靜下來；有煞車下放 1.5–2.5 秒同時吸氣回位，底部不彈跳借力。",
            setupAndExecution: [
              "身體微微前傾約 10–15°，雙手握住 6kg 啞鈴置於大腿外側前方。",
              "手腕保持中立（切勿刻意過度倒茶水式內旋，避免肩夾擠！維持大拇指與小拇指齊平或大拇指微朝上即可）。",
              "手臂維持微彎（約 15–20°），沿著身體斜前方 30°（肩胛平面）向外側劃出大圓弧，舉到略低於肩膀高度（約 80°–85°）即可。",
              "在頂點停頓 0.5 秒感受中三角肌強烈灼熱，再慢速抗重力下放至大腿前側（底部不完全放鬆貼死身體，保留 10% 張力）。"
            ],
            commonMistakes: [
              "錯誤：聳肩＋「倒茶水」手腕內旋 → 修正：雙肩主動往下壓向褲袋，手掌自然朝下或拇指微上。",
              "錯誤：腰部前後晃動借力甩起來 → 修正：靠在 75° 椅背上執行「胸靠/坐姿嚴格側平舉」。"
            ],
            loadAdjustment:
              "請從 3kg 或 4kg 起手！中三角肌對張力時間極度敏感。用 4–6kg 做滿 4×16（RIR 0–1）且完全不聳肩後，才加 0.5–1kg；達到 6kg 滿載後，在最後一組力竭時可加做 5–6 下「下半程長肌長度半程次數（Long-length partials）」。",
            videos: makeVideos(
              "側平舉 中三角",
              "側平舉 為什麼難 聳肩",
              "Jeff Nippard dumbbell lateral raise form",
              "搜尋「金剛熊說康復 側平舉」",
              [
                {
                  id: "HeovYNoZDRg",
                  label: "動作示範：科學側平舉",
                  author: "Jeff Nippard",
                  title: "A Better Way To Do Lateral Raises"
                },
                {
                  id: "3jFWllx19P0",
                  label: "金剛熊：手腕對位細節",
                  author: "David Miao | 金剛熊說康復",
                  title: "側平舉沒感覺？因為你的手腕在“打架”！"
                }
              ]
            )
          },
          {
            id: "d1-oh-triceps",
            name: "過頭上斜啞鈴三頭臂屈伸",
            enName: "Overhead Dumbbell Triceps Extension",
            equipment: "25kg 可調式啞鈴（單隻雙手握）或 6kg×2 ＋ 健身椅（75°）",
            targetMuscles: ["肱三頭肌長頭（佔三頭體積約 2/3）"],
            sets: 3,
            reps: "10–14",
            rir: "1",
            restSeconds: 80,
            tempo: "2-1-X-0",
            whyHighROI:
              "多篇肌肥大實證研究指出，手臂舉過頭頂執行的過頭臂屈伸，因長頭跨越肩關節而被極度拉伸，增肌效果遠勝單純滑輪下壓。",
            davidMiaoBreathing:
              "手舉過頭最容易出現「肋骨外翻、腰椎拱起」代償！務必在雙手舉高前先吐氣壓低肋骨、固定腹腔；吸氣並有煞車、不拖戲地控制 1.5–2.5 秒下放彎曲手肘往後頸深處拉伸，底部微停不彈跳，吐氣帶著爆發意圖伸直手臂（僅在修軌跡或重量封頂時才啟用 3–4 秒慢離心工具）。",
            setupAndExecution: [
              "椅背調高至 75° 坐穩，雙手疊握一隻啞鈴內片（或雙手各持輕啞鈴採對握）。",
              "將手臂舉至耳側斜上方，上臂盡量保持穩定朝天、手肘不要大幅外撇，雙肩放鬆下沉。",
              "吸氣有煞車控制 1.5–2.5 秒彎曲手肘，直到前臂充分貼近上臂、三頭肌深層拉開為止，微停 0.5 秒（不彈跳）。",
              "吐氣帶著爆發意圖以三頭肌發力伸直手肘回到起點（頂峰保持輕微控制不反彈鎖死肘關節）。"
            ],
            commonMistakes: [
              "錯誤：為了下放更深而狂挺腰 → 修正：上背緊貼椅背，肋骨下沉固定。",
              "錯誤：手肘關節感到刺痛 → 修正：改用雙手各拿較輕啞鈴（6kg×2）採對握，或先用 45kg 彈力帶過頭伸展暖肘。"
            ],
            loadAdjustment:
              "單隻啞鈴建議 10–14kg 起跳（雙手共握）。若肘肌腱感覺緊繃，先以 14–15 下高次數養好肌腱耐受度再加重；目標 3×14 標準無代償後每次加 2kg。",
            videos: makeVideos(
              "臂屈伸 三頭肌",
              "臂屈伸 肋骨 肘痛",
              "Jeff Nippard overhead triceps extension study",
              "搜尋「金剛熊說康復 臂屈伸」與「過頭三頭伸展」",
              [
                {
                  id: "b_r_LW4HEcM",
                  label: "動作示範：過頭三頭屈伸",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Overhead DB Tricep Extension"
                },
                {
                  id: "Gmp3VgWgQkI",
                  label: "金剛熊：長頭訓練黃金法則",
                  author: "David Miao | 金剛熊說康復",
                  title: "頸後臂屈伸，雙手不如單手！揭秘長頭訓練的黃金法則"
                }
              ]
            )
          },
          {
            id: "d1-band-pushdown",
            name: "彈力帶三頭下壓（穩定肘關節收尾）",
            enName: "Resistance Band Triceps Pushdown",
            equipment: "45kg 彈力帶（固定於門頂或高處）",
            targetMuscles: ["肱三頭肌外側頭與內側頭"],
            sets: 3,
            reps: "15–20",
            rir: "0–1",
            restSeconds: 60,
            tempo: "2-0-X-1",
            whyHighROI:
              "利用彈力帶在「頂峰收縮（手臂伸直端）」阻力最大的特性，與前一個過頭伸展（底部拉伸阻力最大）形成完美的阻力曲線互補！",
            davidMiaoBreathing:
              "站姿雙腳微前後分立、足底三點踩穩；吐氣時手臂往下壓直並順勢讓核心收緊，吸氣時有煞車控制回放至前臂與地面平行偏上，上臂全程輕貼側肋、不聳肩不前扣。",
            setupAndExecution: [
              "將彈力帶繞過門框上方（門關緊鎖好或使用門錨）或高處堅固支點。",
              "雙手握住彈力帶兩端，身體微前傾 10°，手肘固定在腰側兩旁。",
              "保持手腕中立不彎折，吐氣帶著爆發意圖將雙手果斷往下壓到底並微往兩側分開，頂峰停留 1 秒擠壓三頭外側頭。",
              "吸氣有煞車控制 1.5–2.5 秒回放到手肘彎曲約 100–110°（不讓彈力帶反彈、保持張力不鬆掉）。"
            ],
            commonMistakes: [
              "錯誤：肩膀往前內扣壓下去 → 修正：挺出胸骨但不聳肩，只動肘關節。",
              "錯誤：手腕過度勾起或壓彎 → 修正：前臂與拳背成一直線。"
            ],
            loadAdjustment:
              "透過「手握彈力帶的位置高低」微調阻力：握越高阻力越大、握越低越輕。每次 3×20 都能完整頂峰停留 1 秒時，將握點往上移 5–8 公分。",
            videos: makeVideos(
              "三頭肌 握姿",
              "三頭肌 手腕 肩前扣",
              "band triceps pushdown form",
              "搜尋「金剛熊說康復 肘關節超伸」",
              [
                {
                  id: "PtHlGbiCglY",
                  label: "動作示範：彈力帶三頭下壓",
                  author: "Go with JO FITNESS",
                  title: "Triceps Pushdown Mistakes | Fix Your Form with Resistance Bands"
                },
                {
                  id: "XLJlQ3tqBWI",
                  label: "金剛熊：肘關節超伸保護",
                  author: "David Miao | 金剛熊說康復",
                  title: "如果遇到肘關節超伸的會員，你會帶她怎麼訓練？"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "推日降壓收操（5 分鐘）",
          detail:
            "瑜珈墊仰臥 90-90 呼吸 10 次（吸 4 秒、吐 6–8 秒），把推日緊繃的胸廓與交感神經降回副交感狀態；再用滾筒輕滾胸側與背闊 2 分鐘。"
        }
      },

      {
        id: "day-2",
        code: "PULL",
        title: "Day 2｜拉日（背闊、中上背、後三角、二頭）",
        subtitle: "先建腹內壓地基 × 不聳肩精準拉背 × 長肌長度二頭彎舉",
        recommendedDay: "週二 19:15–20:35",
        estimatedMinutes: 80,
        focusMuscles: ["背闊肌", "中下斜方肌與菱形肌", "後三角肌", "肱二頭肌"],
        prepRoutine: [
          {
            name: "單按摩球／滾筒闊背肌與胸椎打開",
            duration: "4 分鐘",
            tools: "按摩滾筒 ＋ 單按摩球",
            detail:
              "側躺用滾筒滾壓腋下後側（闊背肌與大圓肌）各側 45 秒，手腕朝上舉高配合深吸深吐；若上背偏緊，再用雙按摩球滾動胸椎 1 分鐘，恢復拉背所需的胸椎微伸展空間。",
            videos: makeVideos(
              "背 呼吸 放鬆",
              "闊背肌 滾筒 放鬆",
              "latissimus dorsi foam roller thoracic mobility",
              "搜尋「金剛熊說康復 胸椎靈活性」",
              [
                {
                  id: "OBubNankJuY",
                  label: "滾筒闊背肌放鬆示範",
                  author: "Strive PT and Training",
                  title: "Lat Release - Foam Roller"
                },
                {
                  id: "ubdPUivHVpI",
                  label: "金剛熊：胸椎靈活性測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                }
              ]
            )
          },
          {
            name: "靠椅 90-90 呼吸 ＋ 彈力帶肩胛後縮與下壓活化",
            duration: "4 分鐘",
            tools: "普通椅子 ＋ 彈力帶",
            detail:
              "先做 5 次 90-90 呼吸找回腹壓；接著雙手輕拉彈力帶做 2×12 下「不聳肩斜下引」（Band Pull-Apart 微斜下軌道），教導下斜方肌先把肩膀壓離耳朵。",
            videos: makeVideos(
              "坐姿划船 呼吸",
              "下斜方肌 肩胛 呼吸",
              "band pull apart scapular depression",
              "搜尋「金剛熊說康復 上斜方肌緊張」",
              [
                {
                  id: "bNDy6eCz_Sg",
                  label: "金剛熊：呼吸應用重置",
                  author: "David Miao | 金剛熊說康復",
                  title: "坐姿推胸之前，呼吸的應用相當重要"
                },
                {
                  id: "UrRL081kjOU",
                  label: "金剛熊：降上斜方肌張力",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正解決上斜方肌緊張的方法"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d2-cs-row",
            name: "45° 胸靠上斜凳啞鈴划船",
            enName: "45° Chest-Supported Incline Dumbbell Row",
            equipment: "25kg 可調式啞鈴 × 2 ＋ 健身椅（調至 45°）",
            targetMuscles: ["中背（菱形肌、中斜方肌）", "後三角肌", "背闊肌上中段"],
            sets: 4,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 120,
            tempo: "2-1-X-1",
            whyHighROI:
              "胸口靠在斜凳上徹底移除下背疲勞與甩腰借力的可能（極高刺激疲勞比），讓你能 100% 專注在背肌收縮與底部肩胛前伸拉伸。",
            davidMiaoBreathing:
              "在斜凳上最怕用腰椎死頂！胸口輕貼椅墊、下肋骨微微收住不離開墊面。吸氣時手臂完全自然垂降，感受氣體灌進後背兩側肋骨撐開肩胛骨；吐氣時先下壓肩胛再用手肘往斜後方拉起，頂峰微停 1 秒同時自然保持胸椎微展。",
            setupAndExecution: [
              "椅背調至約 45°，雙腳穩踩後方地面，胸口上部微露出一點椅緣以利呼吸順暢。",
              "雙手自然垂下握住啞鈴，採用「手指勾握」（無名指與小指微多出力，大拇指不死扣），把前臂當成掛鉤。",
              "底部微停不彈跳，帶著爆發意圖將手肘略朝外展開約 45°，朝腰際斜上方牽引拉起（想像「手肘往天花板畫弧線」）。",
              "頂峰停留 1 秒擠壓中背（肩胛自然靠近但不聳肩），再有煞車不拖戲地控制 1.5–2.5 秒下放讓肩胛骨順暢前伸滑開至完全伸展。"
            ],
            commonMistakes: [
              "錯誤：拉起時整個人往後仰起、頭往前探 → 修正：下巴微收，胸骨貼穩墊子當支點。",
              "錯誤：二頭肌過度緊繃搶戲 → 修正：微調手肘角度與勾握方式，專注手肘向後移而非手掌往上舉。"
            ],
            loadAdjustment:
              "建議單手 12–16kg 起跳。若拉到頂點時肩膀往上縮向耳朵，代表重量過重、上斜方肌接管了動作，立刻降重 2kg；4×12 皆可頂峰停 1 秒無代償後再單手加 2kg。",
            videos: makeVideos(
              "劃船 握法 呼吸",
              "劃船 手指 握法 背肌",
              "Jeff Nippard chest supported dumbbell row",
              "搜尋「金剛熊說康復 劃船 握法」",
              [
                {
                  id: "2ByilQ4NaAs",
                  label: "動作示範：胸靠啞鈴划船",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Chest-Supported Dumbbell Rows"
                },
                {
                  id: "qdtTTtro_To",
                  label: "金剛熊：划船背部發力",
                  author: "David Miao | 金剛熊說康復",
                  title: "這樣練槓鈴劃船，背部肌肉怎麼可能練不大？"
                }
              ]
            )
          },
          {
            id: "d2-sa-row",
            name: "單臂啞鈴划船（扶健身椅背闊肌弧線軌跡）",
            enName: "Single-Arm Dumbbell Row (Lat-Focused Arc)",
            equipment: "25kg 可調式啞鈴 × 1 ＋ 健身椅（平放）",
            targetMuscles: ["背闊肌下緣（寬度與倒三角）", "核心抗旋轉"],
            sets: 3,
            reps: "10–12 / 側",
            rir: "1–2",
            restSeconds: 90,
            tempo: "2-1-X-1",
            whyHighROI:
              "單邊支撐可使用比雙手更大的重量，且能從肩膀正前方一路「畫弧線拉向骨盆口袋」，完整貼合背闊肌的肌纖維走向。",
            davidMiaoBreathing:
              "支撐手用力往下推離椅面（啟動對側前鋸肌穩住肩胛），雙腳足底抓地建立腹壓。吸氣下放啞鈴至最前端，讓同側背闊肌與側肋充分拉長；吐氣時手肘貼身往「同側褲袋方向」劃弧後拉，軀幹不可像開門一樣大幅旋轉借力。",
            setupAndExecution: [
              "建議採「雙腳踩地＋單手扶椅背或椅面」的弓箭步/半俯身姿勢（比單膝跪椅更穩定且骨盆更中立）。",
              "支撐手手臂打直把身體撐穩，脊椎保持自然中立平直。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放，讓啞鈴微微向前下方延伸（不歪腰），感受背闊肌從骨盆一路拉到腋下，底部微停不彈跳。",
              "帶著爆發意圖發力，讓手肘緊貼體側往骨盆後方拉（Hip Pocket），大臂與軀幹齊平即停，切勿拉太高導致肩前頂。"
            ],
            commonMistakes: [
              "錯誤：直上直下像鋸木頭一樣拉向胸口 → 修正：拉向骨盆褲袋方向。",
              "錯誤：支撐側肩膀塌陷、身體跟著啞鈴左右轉 → 修正：支撐手穩推椅面，保持骨盆與肩線水平。"
            ],
            loadAdjustment:
              "這是最能發揮 25kg 單隻啞鈴威力的動作！建議 16–20kg 起跳；一旦到達 25kg 太輕封頂且做滿 12 下仍有餘裕，才啟用「頂峰停 1.5 秒＋3–4 秒慢離心工具」或「最後一組每邊不休息做到底部半程拉伸 6 下」。",
            videos: makeVideos(
              "單臂划船 背闊肌",
              "單臂啞鈴划船 呼吸",
              "Jeff Nippard single arm dumbbell row lat",
              "搜尋「金剛熊說康復 單臂啞鈴划船」",
              [
                {
                  id: "An1uqH75Gi4",
                  label: "金剛熊：單臂划船軌跡",
                  author: "David Miao | 金剛熊說康復",
                  title: "錯誤的單臂啞鈴划船，根本練不大背部肌肉！"
                },
                {
                  id: "yZ5ZVdKJtYc",
                  label: "動作示範：啞鈴划船",
                  author: "Jeff Nippard Clips",
                  title: "DUMBELL ROWS #backday #bodybuilding"
                }
              ]
            )
          },
          {
            id: "d2-band-pullover",
            name: "高點彈力帶直臂下壓（純背闊肌孤立）",
            enName: "Band Straight-Arm Pulldown",
            equipment: "45kg 彈力帶（固定於高處門頂）",
            targetMuscles: ["背闊肌（完全排除二頭肌參與）"],
            sets: 3,
            reps: "12–15",
            rir: "1",
            restSeconds: 75,
            tempo: "2-1-X-1",
            whyHighROI:
              "沒有固定器械滑輪時，這是居家最純粹的「肩伸」背闊肌動作，能教會神經系統怎麼繞過二頭肌直接啟動背闊。",
            davidMiaoBreathing:
              "站姿微屈髖（臀部微後推約 20°），先吐氣收住下肋骨避免拱腰；吸氣時雙手舉至高點斜前方，感受腋下與後側胸廓被拉開；吐氣時下壓彈力帶至大腿兩側，肋骨持續保持下沉不外翻。",
            setupAndExecution: [
              "將彈力帶固定於高處（門頂或高橫樑），後退幾步至手臂舉在斜上方 135° 時仍有張力。",
              "手肘保持微彎固定（約 15° 鎖定角度，過程中不再彎曲）。",
              "在高點拉伸位微停不彈跳，吐氣帶著爆發意圖「把兩邊腋下夾緊擠碎橘子」，用手臂外側往下往後果斷壓向大腿褲縫。",
              "停頓 1 秒擠壓背闊肌，再有煞車不拖戲地控制 1.5–2.5 秒回放到頭部斜前方拉伸位置，不讓彈力帶反彈。"
            ],
            commonMistakes: [
              "錯誤：站太直並用腰往後反弓下壓 → 修正：微屈髖並收緊前側腹壁。",
              "錯誤：變成三頭肌下壓（手肘一直伸直彎曲） → 修正：固定肘角度，只動肩關節。"
            ],
            loadAdjustment:
              "透過往後退半步或握高一點增加阻力；若壓到底時覺得頸前側用力或憋氣，往前站半步降低拉力。",
            videos: makeVideos(
              "背闊肌 發力 直臂",
              "背闊肌 下壓 呼吸",
              "straight arm pulldown band lats",
              "搜尋「金剛熊說康復 背闊肌 呼吸」",
              [
                {
                  id: "suDvuvet9zU",
                  label: "動作示範：彈力帶直臂下壓",
                  author: "Clench Fitness",
                  title: "Banded Straight Arm Lat Pulldown"
                },
                {
                  id: "AF9iEy3vc3Y",
                  label: "金剛熊：背闊與胸曲呼吸",
                  author: "David Miao | 金剛熊說康復",
                  title: "大多人練不到下背肌肉的真正原因"
                }
              ]
            )
          },
          {
            id: "d2-band-facepull",
            name: "彈力帶面拉（肩外旋＋後束姿勢救星）",
            enName: "Resistance Band Face Pull with External Rotation",
            equipment: "45kg 彈力帶（固定於胸口至額頭高度）",
            targetMuscles: ["後三角肌", "棘下肌與小圓肌（肩袖外旋肌）", "中下斜方肌"],
            sets: 3,
            reps: "15–20",
            rir: "1–2",
            restSeconds: 65,
            tempo: "2-1-1-1",
            whyHighROI:
              "每個現代久坐上班族與推舉訓練者必備的康復＋美背動作！平衡大量臥推帶來的內旋肌張力，強化肩袖穩定並拉開圓肩。",
            davidMiaoBreathing:
              "雙腳前後站穩，切忌在拉向臉部時刻意挺腰頂出肋骨！吸氣手臂向前伸展；吐氣將彈力帶拉向額頭兩側並做「雙手展示二頭肌（W 字外旋）」動作，保持頸部完全放鬆。",
            setupAndExecution: [
              "彈力帶固定在約鎖骨到額頭高度，雙手採對握或正手寬握。",
              "後退建立張力，肩膀主動下沉遠離耳朵。",
              "吐氣將彈力帶拉向額頭/雙耳兩側，同時把大拇指往後方旋轉（讓手背朝向牆後），手肘保持略低於肩。",
              "在 W 字頂點停留 1 秒感受上背與肩後側發熱，吸氣有煞車控制 1.5–2.5 秒回原位。"
            ],
            commonMistakes: [
              "錯誤：拉的時候頭往前伸去湊彈力帶（烏龜頸） → 修正：收下巴讓後腦勺往後推。",
              "錯誤：用力過猛變成仰身借力 → 修正：這是精細康復與後束雕琢動作，務必輕柔控制。"
            ],
            loadAdjustment:
              "永遠把品質與肩袖外旋感受放第一位。做滿 3×20 且斜方肌上束毫無緊繃，才退後半步增加彈性張力。",
            videos: makeVideos(
              "肩袖 外旋 面拉",
              "圓肩 肩袖 外旋",
              "Jeff Cavaliere face pull band form",
              "搜尋「金剛熊說康復 肩外旋」",
              [
                {
                  id: "m8s7cblgdDQ",
                  label: "動作示範：彈力帶面拉",
                  author: "In Depth Fitness",
                  title: "Banded face pull to external rotation"
                },
                {
                  id: "-lvhe5z0vCo",
                  label: "金剛熊：肩外旋解鎖背部",
                  author: "David Miao | 金剛熊說康復",
                  title: "拒絕下背空蕩蕩！掌握肩外旋細節，瞬間解鎖背部聖誕樹"
                }
              ]
            )
          },
          {
            id: "d2-preacher-curl",
            name: "牧師板單臂啞鈴彎舉",
            enName: "Preacher Pad Single-Arm Dumbbell Curl",
            equipment: "25kg 或 6kg 可調式啞鈴 ＋ 牧師板",
            targetMuscles: ["肱二頭肌短頭（肌峰厚度）", "肱肌"],
            sets: 3,
            reps: "10–12 / 側",
            rir: "0–1",
            restSeconds: 75,
            tempo: "2-1-X-0",
            whyHighROI:
              "完整發揮您的牧師板！牧師板將上臂鎖定在斜面上，徹底杜絕甩腰借力，同時在「動作下半段（接近伸直）」提供最大的阻力矩，安全精準。",
            davidMiaoBreathing:
              "David Miao 在手臂訓練特別強調「先掌握正確握力與腕關節對位，才練得大二頭而不傷手肘」。坐穩後雙腳踩地建立核心，吸氣有煞車不拖戲下放 1.5–2.5 秒至手肘接近伸直（留 5° 微彎保護肌腱、底部微停不彈跳），吐氣帶著爆發意圖彎舉並保持手腕平直不勾腕。",
            setupAndExecution: [
              "調整椅子與牧師板高度，讓腋下舒適貼齊牧師板上緣，身體微前傾穩固。",
              "單手握住啞鈴（中立略微旋後），手腕保持剛性平直（不要像折湯匙一樣猛勾手腕，否則前臂屈肌會搶走發力）。",
              "吸氣有煞車不拖戲下放 1.5–2.5 秒到底部接近全伸直處微停 0.5 秒（不彈跳）。",
              "吐氣帶著爆發意圖沿原軌跡彎舉至前臂略垂直地面前即停（避免舉太高造成頂點完全沒張力）。"
            ],
            commonMistakes: [
              "錯誤：重量太重在底部猛然彈起，容易拉傷二頭遠端肌腱 → 修正：底部必須完全可控、慢慢煞車。",
              "錯誤：肩膀離墊聳起借力 → 修正：把該側肩胛骨輕沉貼住牧師板斜度。"
            ],
            loadAdjustment:
              "單臂牧師彎舉比想像中難！建議從 6–9kg 起跳。若底部煞車不住開始彈跳或勾腕代償，就降重 1–2kg 並可短暫啟用「3–4 秒慢離心工具」修穩軌跡；雙手各穩做 3×12（RIR 0–1）後再加 1–2kg。",
            videos: makeVideos(
              "二頭肌 握力 手腕",
              "彎舉 握力 二頭肌",
              "Jeff Nippard preacher curl dumbbell",
              "搜尋「金剛熊說康復 彎舉 手腕」",
              [
                {
                  id: "Mv-KfOHYnGg",
                  label: "動作示範：牧師板彎舉",
                  author: "TylerPath",
                  title: "If you Avoid Doing this on Preacher Curl There is No Point"
                },
                {
                  id: "VJtS3fw3IdU",
                  label: "金剛熊：手腕力量傳導",
                  author: "David Miao | 金剛熊說康復",
                  title: "二頭肌沒感覺？別再甩大重量了，先看看你的手腕！"
                }
              ]
            )
          },
          {
            id: "d2-incline-curl",
            name: "45° 上斜凳啞鈴彎舉",
            enName: "45° Incline Dumbbell Curl",
            equipment: "25kg 或 6kg 可調式啞鈴 × 2 ＋ 健身椅（調至 45°）",
            targetMuscles: ["肱二頭肌長頭（極致長肌長度拉伸）"],
            sets: 3,
            reps: "10–14",
            rir: "0–1",
            restSeconds: 75,
            tempo: "2-1-X-0",
            whyHighROI:
              "與牧師板形成黃金雙殺！上斜坐姿讓手肘自然落在軀幹後方，使跨越肩關節的二頭肌長頭在底部處於最大拉伸位，是現代科學證實增肌效率最高的二頭動作之一。",
            davidMiaoBreathing:
              "背部與後腦勺輕靠 45° 椅背，不可為了舉起重量而憋氣挺腰！先吸氣下放手臂至完全垂直地面（感受肩膀前側與二頭深層拉開），吐氣同時收緊腹壁貼穩椅背、帶著爆發意圖彎舉啞鈴。",
            setupAndExecution: [
              "椅背調至 45°（若覺得肩前緊繃可調回 60°），雙腳穩踩地面，肩胛自然沉貼椅墊。",
              "雙手各持一隻啞鈴垂於身體兩側後方，掌心朝前（旋後位）。",
              "保持「手肘指向地板固定不動」（不要在彎舉過程中把手肘往前晃出去！），底部微停不彈跳，單純屈肘帶著爆發意圖把啞鈴舉起至二頭極致收縮。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放回垂直位並微停 0.5 秒，消除所有擺盪慣性（僅在動作失控修軌跡或重量封頂時才拉長到 3–4 秒慢離心）。"
            ],
            commonMistakes: [
              "錯誤：舉起時手肘往前跑 → 修正：這會偷走長頭的拉伸張力，把重心想成「手肘釘在垂直線後側」。",
              "錯誤：仰頭或聳肩 → 修正：後腦勺輕鬆貼靠椅背，視線看前方。"
            ],
            loadAdjustment:
              "建議單手 6–8kg 起跳。若已達 6kg 滿載要往上跳，可與 25kg 組合裡的輕片調整成 7–8kg；力竭時可站起來改做 3–4 下站姿彎舉（機械遞減 Mechanical Drop Set）榨乾肌纖維。",
            videos: makeVideos(
              "二頭肌 彎舉",
              "二頭肌 手肘 呼吸",
              "Jeff Nippard incline dumbbell curl",
              "搜尋「Jeff Nippard incline curl」與「金剛熊說康復 二頭肌」",
              [
                {
                  id: "ZQW-4wZmWK0",
                  label: "動作示範：上斜啞鈴彎舉",
                  author: "GainLords / Jeff Nippard",
                  title: "Jeff Nippard Rates Incline Curls"
                },
                {
                  id: "VJtS3fw3IdU",
                  label: "金剛熊：手腕力線細節",
                  author: "David Miao | 金剛熊說康復",
                  title: "二頭肌沒感覺？別再甩大重量了，先看看你的手腕！"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "拉日降壓收操（5 分鐘）",
          detail:
            "前臂屈肌伸展各 30 秒 ＋ 嬰兒式（雙手往斜前延伸）配合 8 次深吸慢吐，充分釋放背闊肌與豎脊肌張力。"
        }
      },

      {
        id: "day-3",
        code: "LEGS",
        title: "Day 3｜腿日 A（股四頭主導＋下肢功能鏈整合）",
        subtitle: "足底三點扎根 × 骨盆瞬間歸位熱身 × 無傷膝腰深蹲系統",
        recommendedDay: "週三 19:15–20:40",
        estimatedMinutes: 85,
        focusMuscles: ["股四頭肌", "臀大肌與臀中肌", "膕繩肌輔助", "核心抗伸展"],
        prepRoutine: [
          {
            name: "單按摩球足底三點喚醒 ＋ 滾筒股四頭/內收肌放鬆",
            duration: "4 分鐘",
            tools: "單按摩球 ＋ 按摩滾筒",
            detail:
              "赤腳或穿薄襪站姿踩單按摩球，滾壓大腳趾球、小腳趾球與腳跟內外側各 45 秒；接著用滾筒滾壓大腿前側與內側各 45 秒，配合吐氣釋放久坐緊繃。",
            videos: makeVideos(
              "深蹲 足踝 足底",
              "足底 距骨 深蹲晃動",
              "foot tripod drill squat ankle mobility",
              "搜尋「金剛熊說康復 足踝功能訓練」",
              [
                {
                  id: "6DP1OIGy8_w",
                  label: "Squat Univ：足底三點支撐",
                  author: "Squat University",
                  title: "AMAZING Squat Tip (Tripod Foot)"
                },
                {
                  id: "GN4ZvkKJ55M",
                  label: "金剛熊：足踝功能高效訓練",
                  author: "David Miao | 金剛熊說康復",
                  title: "如何讓足踝功能訓練的效果更高效？"
                }
              ]
            )
          },
          {
            name: "金剛熊深蹲前「骨盆歸位熱身」＋ 翹臀圈側向喚醒",
            duration: "4 分鐘",
            tools: "翹臀圈 ＋ 普通椅子/瑜珈墊",
            detail:
              "先做 6 次 90-90 呼吸擺正骨盆（改善骨盆前傾/屁股眨眼），再套上翹臀圈於膝上做 15 次「貝殼式/徒手深蹲微停」，讓臀中肌在深蹲前就先上線。",
            videos: makeVideos(
              "深蹲 熱身 骨盆",
              "深蹲前必做 骨盆歸位",
              "glute loop squat warmup pelvic tilt",
              "搜尋「金剛熊說康復 深蹲 熱身 骨盆」",
              [
                {
                  id: "nrZmaXvFKfM",
                  label: "金剛熊：深蹲前骨盆歸位",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲前必做！這個熱身讓你的骨盆瞬間歸位！"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "金剛熊：臀部發力活化",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d3-goblet-squat",
            name: "高腳杯／前架位槓鈴深蹲",
            enName: "Goblet / Front-Rack Barbell Squat",
            equipment: "25kg 可調式啞鈴 × 1（或接桿成槓鈴前蹲）＋ 翹臀圈（選配暖身組）",
            targetMuscles: ["股四頭肌", "臀大肌", "核心上背抗屈曲"],
            sets: 4,
            reps: "8–12",
            rir: "2",
            restSeconds: 150,
            tempo: "2-1-X-0",
            whyHighROI:
              "前置負重（高腳杯或前架位）天然迫使軀幹更直立、更深入屈膝刺激股四頭肌，同時極大幅度減輕腰椎剪力，且極度考驗與訓練 360° 核心腔壓。",
            davidMiaoBreathing:
              "David Miao 特別提醒「避免過度寬距蹲在不當腹壓下衝擊盆底肌」。站立於頂端先吸滿氣至 360° 腹腔與後腰（不是鼓胸聳肩），憋住這層「氣囊保護罩」有煞車不拖戲（1.5–2.5 秒）平順下蹲至最低點微停不彈跳；起身帶著爆發意圖推起，通過最吃力的中段後開始吐氣，站直後再完全換氣（忌連續悶氣做完一組）。",
            setupAndExecution: [
              "雙腳比肩略寬，腳尖微外八約 15–20°，執行「足底三點（大拇趾球、小趾球、腳跟）抓地」，膝蓋永遠對齊第 2、3 腳趾方向。",
              "雙手捧住 25kg 啞鈴上端緊貼鎖骨前（若超過 25kg，可接成槓鈴採十字交叉前架位或兩手各扛一隻啞鈴於肩前 Front-Rack）。",
              "下蹲時有煞車不拖戲（1.5–2.5 秒）把骨盆垂直往兩腳跟之間坐下去，髖膝同時啟動，蹲至大腿至少與地面平行或更深（以腰椎不反轉圓腰為準），底部微停 0.5 秒不彈跳。",
              "站起時帶著爆發意圖想像用整個腳掌把地板踩穿，臀與腿同步發力推起直上，頂端不刻意過度往前頂髖。"
            ],
            commonMistakes: [
              "錯誤：站太寬且膝蓋往內塌陷，導致盆底肌與內側膝韌帶受壓 → 修正：縮回適中站距，膝蓋主動往腳趾方向張開。",
              "錯誤：底部出現「屁股眨眼（Butt Wink）」圓腰 → 修正：縮短下蹲深度 3–5 公分至腰椎仍維持平直的極限點，或見 Day 5 腳跟墊高版。"
            ],
            loadAdjustment:
              "高腳杯起手建議 16–20kg。當單隻 25kg 高腳杯做滿 4×12（RIR 2）後，立刻進階成「雙手肩前雙啞鈴前蹲（最高可達 25kg×2 = 50kg）」或「槓鈴前蹲」！注意只要出現憋氣頭暈、盆底墜感或腰部彎曲，立刻降重並檢視呼吸換氣節律。",
            videos: makeVideos(
              "深蹲 盆底肌 骨盆",
              "寬距蹲 盆底肌 深蹲晃動",
              "Jeff Nippard goblet squat front squat form",
              "搜尋「金剛熊說康復 深蹲 骨盆」與「寬距蹲 盆底肌」",
              [
                {
                  id: "lRYBbchqxtI",
                  label: "動作示範：高腳杯深蹲",
                  author: "SquatCouple",
                  title: "HOW TO DO A GOBLET SQUAT"
                },
                {
                  id: "exZXpneZqNI",
                  label: "金剛熊：寬距蹲與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
                }
              ]
            )
          },
          {
            id: "d3-bss",
            name: "保加利亞分腿蹲（後腳搭椅子）",
            enName: "Bulgarian Split Squat",
            equipment: "25kg 可調式啞鈴 × 2（或單隻對側負重）＋ 普通椅子/健身椅",
            targetMuscles: ["前腳股四頭肌", "臀大肌深層拉伸", "骨盆單邊水平穩定"],
            sets: 3,
            reps: "8–12 / 側",
            rir: "1–2",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "居家腿日真正的王牌！單邊動作解決雙邊負重天花板（單側只需拿兩隻 12–20kg 就能給腿臀極度恐怖的張力），同時矯正左右腳不對稱與久坐緊繃的對側髖屈肌。",
            davidMiaoBreathing:
              "先對準前腳足底三點，後腳背輕輕搭在椅子上（後腳只負責約 10–15% 平衡，絕不死蹬）。頂端吸氣建立核心腹壓，有煞車不拖戲下蹲 1.5–2.5 秒時感受前側臀部與大腿被拉開、同時後側髖屈肌打開；底部微停不彈跳，前腳全腳掌帶著爆發意圖推地起身過半後吐氣，全程保持骨盆兩側像水平儀一樣齊平不歪斜。",
            setupAndExecution: [
              "椅子靠牆放置更穩，先坐在椅緣把一腳往前伸直定位，腳跟著地處即為前腳站位。",
              "前腳掌踩實，軀幹微微前傾約 10–15°（切勿像做後下腰一樣仰頭挺腰！前傾角度與前腳小腿平行）。",
              "先從「較弱側腳」開始做，決定當天兩邊的次數上限。",
              "有煞車不拖戲地控制 1.5–2.5 秒垂直往下往後坐（想像後腳膝蓋朝椅腳下方垂直落去），蹲至前腿大腿平行地面或略低，微停 0.5 秒不彈跳後前腳帶著爆發意圖發力推回。"
            ],
            commonMistakes: [
              "錯誤：雙腳站成「走鋼索」前後一直線導致狂搖晃 → 修正：兩腳左右保持與骨盆同寬（約兩個拳頭寬）的軌道距離。",
              "錯誤：後腳過度施力或踮腳頂椅子 → 修正：放鬆後腳踝，90% 重量放在前腳掌。"
            ],
            loadAdjustment:
              "初期強烈建議先「徒手 1 組＋單手對側拿 8–12kg」確認骨盆不歪斜、不膝痛；雙邊都穩做 3×12（RIR 1–2）後才改雙手各拿啞鈴遞增。每次加重量幅度以雙手合計 +2kg 為宜。",
            videos: makeVideos(
              "臀部不對稱 分腿蹲",
              "單腿蹲 骨盆 膝蓋痛",
              "Jeff Nippard bulgarian split squat",
              "搜尋「金剛熊說康復 臀部不對稱」與「單腿 骨盆」",
              [
                {
                  id: "A9OxBT-6Mw0",
                  label: "動作示範：王牌分腿蹲解析",
                  author: "Jeff Nippard",
                  title: "Top 3 Quad Exercises For Tree Trunk Legs"
                },
                {
                  id: "RpV2HNsOBro",
                  label: "金剛熊：改善臀部不對稱",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀部出現不對稱？4個訓練動作教你改善"
                }
              ]
            )
          },
          {
            id: "d3-rdl",
            name: "啞鈴／槓鈴羅馬尼亞硬舉（RDL）",
            enName: "Dumbbell / Barbell Romanian Deadlift",
            equipment: "25kg 可調式啞鈴 × 2（或接成槓鈴）",
            targetMuscles: ["膕繩肌（大腿後側）", "臀大肌", "豎脊肌等長耐力"],
            sets: 3,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 135,
            tempo: "2-1-X-0",
            whyHighROI:
              "與深蹲互補的髖鉸鏈（Hip Hinge）王牌動作！讓膕繩肌在極長肌長度下承受高機械張力，強化後側鏈並保護膝蓋。",
            davidMiaoBreathing:
              "起始站立位「吸滿 360° 腹壓＋微收下肋骨（勿死夾臀或反弓腰）」，憋住這層核心支撐有煞車不拖戲屈髖下放 1.5–2.5 秒；感受到大腿後側像弓弦被拉滿時微停 0.5–1 秒（底部不彈跳）；帶著爆發意圖靠「臀部向前夾推」拉起軀幹過半程後順暢吐氣，每下頂端重新吸氣重整腔壓。",
            setupAndExecution: [
              "雙腳與肩同寬或略窄，腳尖朝前，足底三點踩實，膝蓋微彎約 15° 並全程鎖定該彎曲角度（絕不越蹲越彎變成深蹲，也不鎖死膝關節）。",
              "啟動時用「臀部往後牆推」帶動上半身自然前傾（想像要用屁股去關身後的車門），重量緊貼大腿前側一路滑過膝蓋下方至小腿中上段。",
              "背闊肌保持輕微張力把槓鈴/啞鈴「貼近身體重心」不往前蕩離。",
              "當感覺臀部無法再往後推（通常在小腿中上段、背仍完全平直）時即為最低點，切忌為了摸地板而圓腰！"
            ],
            commonMistakes: [
              "錯誤：看鏡子仰頭導致頸椎過度伸展 → 修正：視線隨身體前傾自然看向斜前方地板，保持頸椎與胸椎成直線。",
              "錯誤：重量離身體太遠導致下背痠痛 → 修正：啞鈴/槓鈴永遠像刮腿毛一樣貼著腿滑動。"
            ],
            loadAdjustment:
              "雙手各 14–18kg 起跳（或接成 30–35kg 槓鈴）。一旦覺得下背比大腿後側先痠，代表髖鉸鏈沒做好或過重，立即減重並練習「徒手靠牆碰屁股」。做滿 3×12（RIR 1–2）後每次加 2–4kg。",
            videos: makeVideos(
              "硬拉 腹壓 腰痛",
              "硬拉 盆底肌 下背痛",
              "Jeff Nippard romanian deadlift RDL",
              "搜尋「金剛熊說康復 硬拉」與「Jeff Nippard RDL」",
              [
                {
                  id: "_oyxCn2iSjU",
                  label: "動作示範：RDL 完美教學",
                  author: "Jeff Nippard",
                  title: "HOW TO DO ROMANIAN DEADLIFTS (RDLs)"
                },
                {
                  id: "tzEtyLbWOTg",
                  label: "金剛熊：告別硬拉腰酸",
                  author: "David Miao | 金剛熊說康復",
                  title: "直腿硬拉別把腰挺太直！告別彈響髖與站立腰酸！"
                }
              ]
            )
          },
          {
            id: "d3-hip-thrust",
            name: "槓鈴臀推 ＋ 翹臀圈",
            enName: "Barbell Hip Thrust with Glute Loop",
            equipment: "啞鈴組接成槓鈴（最高 ~50kg）＋ 健身椅 ＋ 翹臀圈 ＋ 瑜珈墊捲墊保護髖部",
            targetMuscles: ["臀大肌（高負荷峰值收縮）", "臀中肌（對抗翹臀圈）"],
            sets: 3,
            reps: "10–14",
            rir: "1",
            restSeconds: 120,
            tempo: "2-0-X-1",
            whyHighROI:
              "完美運用您的可變槓鈴組與翹臀圈！深蹲與 RDL 在底部張力最大，臀推則在「頂峰完全伸髖」張力最強，同時直接強化骨盆後傾控制與臀部對稱性。",
            davidMiaoBreathing:
              "David Miao 教導臀推極為重視「肋骨與骨盆聯動」：很多人推起來臀部沒感覺卻腰痠，是因為頂起來時把肋骨往上頂飛！正確做法：下巴微收看前方膝蓋（肋骨就會自然往下壓），下放吸氣、推起頂峰時強而有力吐氣並微做「骨盆後傾收尾骨」，把力量 100% 鎖在臀肌而非腰椎。",
            setupAndExecution: [
              "翹臀圈套在膝蓋上方約 5 公分處；肩胛骨下緣橫靠在健身椅長邊上，槓鈴置於髖摺痕處（務必墊上折疊瑜珈墊保護骨盆）。",
              "調整雙腳站距，讓推到頂點時小腿剛好「完全垂直地面（90°）」，腳尖微外八，膝蓋對抗翹臀圈保持對齊腳尖。",
              "頂起時「眼看膝蓋上方、下巴微收」，底部不彈跳並帶著爆發意圖推到大腿與軀幹呈水平直線即停（再往上頂就會變成折腰代償），頂峰停頓 1 秒用力夾臀。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放骨盆（上半身隨肩胛當軸心整體轉動，不是只有屁股掉下去）。"
            ],
            commonMistakes: [
              "錯誤：仰頭看天花板＋肋骨外翻，腰椎超伸劇痠 → 修正：雙眼盯住前方牆腳或膝蓋，吐氣時主動把胸口往下壓平。",
              "錯誤：雙腳站太近（變股四頭發力）或太遠（變膕繩肌抽筋） → 修正：確保頂端時小腿垂直地面。"
            ],
            loadAdjustment:
              "接成 30kg 槓鈴起步測試肋骨控制；若能做到 3×14（RIR 1）且完全不腰痠，逐步加至 45–50kg；達 50kg 上限後可增加頂峰靜止 2–3 秒或進階成 Day 5 的單腿臀橋。",
            videos: makeVideos(
              "臀推 骨盆",
              "臀推秘笈 臀部不對稱",
              "Bret Contreras barbell hip thrust ribcage tuck",
              "搜尋「金剛熊說康復 臀部上束 練臀」",
              [
                {
                  id: "Bh3DVRq_arE",
                  label: "動作示範：臀推關鍵細節",
                  author: "Bret Contreras Glute Guy",
                  title: "Watch this before doing Hip Thrust!"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "金剛熊：臀部飽滿發力",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          },
          {
            id: "d3-calf-raise",
            name: "單腳站姿負重提踵（底部防彈跳拉伸）",
            enName: "Single-Leg Standing Dumbbell Calf Raise",
            equipment: "25kg 可調式啞鈴 × 1 ＋ 穩固墊高物（厚書/槓片/階梯）",
            targetMuscles: ["腓腸肌", "比目魚肌（足踝穩定基底）"],
            sets: 3,
            reps: "12–16 / 側",
            rir: "0–1",
            restSeconds: 60,
            tempo: "2-2-X-1",
            whyHighROI:
              "小腿肌腱彈性極強，若用彈跳節奏練等於沒練！在底部伸展停頓 2 秒消除阿基里斯腱回彈，才能真正刺激腓腸肌肥大並強化深蹲所需的足踝力學。",
            davidMiaoBreathing:
              "一手輕扶牆壁或健身椅維持平衡，另一手拿啞鈴；下放吸氣並於底部數滿 2 秒充分拉長小腿與足底；吐氣發力由「大腳趾球」主導垂直向上墊腳至最高點（防止腳踝往外側翻倒）。",
            setupAndExecution: [
              "前腳掌踩在穩固階梯邊緣或穩固厚墊高板上，腳跟懸空。",
              "保持膝蓋幾乎伸直（僅微彎 5° 防鎖死），有煞車控制 1.5–2.5 秒下放腳跟至最低點感受深層拉伸，停頓完整 2 秒徹底消除阿基里斯腱回彈。",
              "帶著爆發意圖發力向上墊腳至最高處停留 1 秒，確保重心通過大拇趾與二拇趾球，不可歪向外側小趾。"
            ],
            commonMistakes: [
              "錯誤：像彈簧一樣上下彈跳 → 修正：每次底部停滿 2 秒，立刻感受到完全不同的灼熱感。",
              "錯誤：腳踝外翻（鐮刀腳） → 修正：提醒自己用大腳趾球往下踩起。"
            ],
            loadAdjustment:
              "先從徒手單腳或手拿 6–10kg 開始，待 3×16 都能底部停滿 2 秒再往上加重量。",
            videos: makeVideos(
              "足踝 小腿 距骨",
              "足踝生物力學 小腿",
              "Jeff Nippard standing calf raise stretch pause",
              "搜尋「金剛熊說康復 足背屈 比目魚肌」",
              [
                {
                  id: "E1mG5L9rpFc",
                  label: "動作示範：單腳負重提踵",
                  author: "Evolutio Sports Physio",
                  title: "Dumbbell Single Leg Calf Raise"
                },
                {
                  id: "-Nnwk8lcXZE",
                  label: "金剛熊：小腿與足背屈",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲下不去腳踝總卡死？練腿前先搞小腿，足背屈暴漲30度！"
                }
              ]
            )
          },
          {
            id: "d3-dead-bug",
            name: "死蟲式 360° 呼吸核心抗伸展",
            enName: "Dead Bug with 360° IAP Breathing",
            equipment: "瑜珈墊（進階可雙手夾住 6kg 啞鈴或套彈力帶抗伸展）",
            targetMuscles: ["腹橫肌", "腹直肌深層", "橫膈膜與盆底肌協同"],
            sets: 3,
            reps: "8–10 / 側",
            rir: "1–2",
            restSeconds: 60,
            tempo: "3-1-2-0",
            whyHighROI:
              "完美取代傷腰的仰臥起坐！直接在瑜珈墊上訓練「四肢移動時核心腔壓不漏氣、腰椎不離地」的真實核心功能，也是 David Miao 極推的核心與呼吸整合動作。",
            davidMiaoBreathing:
              "整個動作的靈魂就是呼吸！起始姿腰部輕壓瑜珈墊（非死用力拱背），鼻子吸氣撐飽側腰；嘴巴長吐氣（6 秒）同時緩慢伸出對側手與對側腳，感覺下肋骨死死沉向骨盆、腹部保持緊實平坦不凸起「小山丘」；吸氣時慢慢收回手腳。",
            setupAndExecution: [
              "仰躺於瑜珈墊，髖膝各屈曲 90° 抬起（桌式），雙手伸直指向上方。",
              "吐氣把肋骨下沉貼平下背，先確認腰部下方「連一張紙都塞不進去」。",
              "緩慢將右手往頭頂後方延伸、同時左腳往斜前方伸直（距地面約 10 公分，不觸地）。",
              "只要感覺腰椎開始想拱起離地，立刻停止下放並於該高度停頓吐氣收回！"
            ],
            commonMistakes: [
              "錯誤：腿放太低導致腰椎離地劇痠 → 修正：角度調高至 45° 即可，重點是核心不失守。",
              "錯誤：憋氣快速踢腿 → 修正：每次伸展都必須是一次完整而慢的吐氣。"
            ],
            loadAdjustment:
              "先徒手建立 100% 無漏氣控制；完全輕鬆後，雙手改為舉著一隻 4–6kg 啞鈴不動、僅雙腳交替延伸，或用雙手拉緊彈力帶增加核心抗伸展負荷。",
            videos: makeVideos(
              "核心 呼吸 腹壓",
              "死蟲式 呼吸 核心",
              "Squat University dead bug bracing",
              "搜尋「金剛熊說康復 肋骨外翻 核心」",
              [
                {
                  id: "vgufDyLHcIE",
                  label: "動作示範：死蟲式核心控制",
                  author: "Squat University",
                  title: "STOP Doing DEAD BUG Ab Workout Like This!"
                },
                {
                  id: "cbHpVn_rAow",
                  label: "金剛熊：改善肋骨外翻",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正改善肋骨外翻的方法"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "腿日 A 降壓收操（5 分鐘）",
          detail:
            "半跪姿髖屈肌伸展各側 45 秒（配合骨盆微後傾與慢吐氣）＋ 瑜珈墊靠椅 90-90 深呼吸 8 次，幫下肢與下背快速排酸。"
        }
      },

      {
        id: "day-4",
        code: "UPPER",
        title: "Day 4｜上肢綜合日（胸背平衡＋肩臂雕塑）",
        subtitle: "推拉拮抗平衡 × 槓鈴划船胸椎穩定 × 高效率手臂超級組（週四接髖骨盆活化）",
        recommendedDay: "週四 19:15–20:35",
        estimatedMinutes: 80,
        focusMuscles: ["胸大肌中下束", "整體背部厚度", "後三角肌", "二頭＋三頭超級組"],
        prepRoutine: [
          {
            name: "滾筒胸椎滾壓 ＋ 單球肩後肌群釋放",
            duration: "4 分鐘",
            tools: "按摩滾筒 ＋ 單按摩球",
            detail:
              "滾筒鬆動胸椎 2 分鐘後，將單按摩球靠牆輕壓肩胛骨外側（大圓肌/小圓肌）各 45 秒，解除週一推日與週二拉日累積的肩袖緊繃。",
            videos: makeVideos(
              "肩後 胸椎 放鬆",
              "小圓肌 肩胛 放鬆",
              "posterior shoulder lacrosse ball release",
              "搜尋「金剛熊說康復 胸椎旋轉」",
              [
                {
                  id: "gb3MyYBaeVk",
                  label: "花生球胸椎鬆動示範",
                  author: "Carolina Movement Doc",
                  title: "Thoracic Spine Peanut Mobilization"
                },
                {
                  id: "ubdPUivHVpI",
                  label: "金剛熊：胸椎靈活性測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                }
              ]
            )
          },
          {
            name: "靠椅 90-90 呼吸 ＋ 彈力帶胸前拉開",
            duration: "3 分鐘",
            tools: "普通椅子 ＋ 彈力帶",
            detail:
              "90-90 呼吸 5 個循環後，做 15 次輕阻力彈力帶拉開（Band Pull-Apart），把胸廓和上背暖開。",
            videos: makeVideos(
              "呼吸 胸廓 肩胛",
              "呼吸訓練 肩胛帶穩定",
              "band pull apart posture warmup",
              "搜尋「金剛熊說康復 肩外旋」",
              [
                {
                  id: "AnvRX080sR4",
                  label: "90-90 呼吸示範",
                  author: "Athletic Edge Physical Therapy",
                  title: "90/90 Wall Breathing"
                },
                {
                  id: "-lvhe5z0vCo",
                  label: "金剛熊：肩外旋啟動",
                  author: "David Miao | 金剛熊說康復",
                  title: "拒絕下背空蕩蕩！掌握肩外旋細節，瞬間解鎖背部聖誕樹"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d4-flat-press",
            name: "平板啞鈴／槓鈴臥推",
            enName: "Flat Dumbbell / Barbell Bench Press",
            equipment: "25kg 可調式啞鈴 × 2（或接成槓鈴）＋ 健身椅（平放）",
            targetMuscles: ["胸大肌中束與下緣", "前三角肌", "肱三頭肌"],
            sets: 4,
            reps: "8–10",
            rir: "1–2",
            restSeconds: 135,
            tempo: "2-1-X-0",
            whyHighROI:
              "與 Day 1 的 30° 上斜臥推形成完整胸肌角度覆蓋，平板模式允許推起更高的絕對機械張力（可用雙 25kg 啞鈴或接桿成槓鈴）。",
            davidMiaoBreathing:
              "重申 David Miao 臥推鐵則：腳底三點穩踩地面，吸氣時胸廓向兩側與背部擴張（不要刻意死命夾緊肩胛骨鎖死胸廓！），保持腹壓有煞車不拖戲下放 1.5–2.5 秒、底部不彈跳；帶著爆發意圖推起過最重的中段後均勻吐氣，肋骨保持收納穩定，手腕全程中立不向後折。",
            setupAndExecution: [
              "平躺於健身椅，雙腳微後收但全腳掌踩實地面（勿墊腳尖），產生穩定的足底傳導。",
              "啞鈴採微內轉 45° 箭頭手肘軌跡，有煞車不拖戲地控制 1.5–2.5 秒下放至胸骨中下段兩側高度，感受到胸肌深層拉開停 0.5 秒（底部不彈跳）。",
              "帶著爆發意圖推起並想像「把雙手肱二頭肌往胸口中線夾靠」，頂峰不敲擊啞鈴，維持持續張力。"
            ],
            commonMistakes: [
              "錯誤：大重量時屁股抬離椅面代償 → 修正：臀部全程輕貼椅面，腳掌往前下方蹬地而非往上蹬。",
              "錯誤：手腕向後過度背屈 → 修正：讓啞鈴/槓鈴重心直落於前臂骨正上方。"
            ],
            loadAdjustment:
              "可用單手 16–22kg 起跳；若雙手各 25kg 仍突破 10 下且動作完美，請使用接桿組成 50kg 槓鈴臥推，或加上 45kg 彈力帶繞過椅背做複合阻力臥推；若 25kg/50kg 已太輕封頂，也可啟用 3–4 秒慢離心工具。",
            videos: makeVideos(
              "臥推 肩痛 呼吸",
              "臥推越重肩膀越痛 死夾肩胛骨",
              "Jeff Nippard flat dumbbell bench press",
              "搜尋「金剛熊說康復 臥推越重肩膀越痛」",
              [
                {
                  id: "hWbUlkb5Ms4",
                  label: "動作示範：完美臥推 5 步驟",
                  author: "Jeff Nippard",
                  title: "How To Bench Press With Perfect Technique (5 Steps)"
                },
                {
                  id: "tVVdBdFUEjU",
                  label: "金剛熊：拒絕死夾肩胛",
                  author: "David Miao | 金剛熊說康復",
                  title: "臥推越重肩膀越痛？死夾肩胛骨反而毀了你的肩關節！"
                },
                {
                  id: "iDFq1q_NlSw",
                  label: "金剛熊：槓鈴臥推細節",
                  author: "David Miao | 金剛熊說康復",
                  title: "如果你正在練槓鈴臥推，這期內容將對你有很大幫助"
                }
              ]
            )
          },
          {
            id: "d4-bb-row",
            name: "俯身槓鈴划船（啞鈴組接桿成槓鈴）",
            enName: "Barbell Bent-Over Row",
            equipment: "25kg 啞鈴組接桿成槓鈴（可達 ~50kg）",
            targetMuscles: ["整體背部厚度（背闊、中斜方、菱形肌）", "下背等長穩定"],
            sets: 4,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 135,
            tempo: "2-1-X-0",
            whyHighROI:
              "把您器材的「可變槓鈴組」發揮到極致！相較於胸靠划船，俯身槓鈴划船能同步訓練整個後側鏈的抗屈曲剛性與背肌爆發協調。",
            davidMiaoBreathing:
              "David Miao 曾指出「槓鈴划船離不開呼吸應用，腰痠往往來自腹壓失守」。於站姿屈髖約 45° 定好位置後，先深吸氣建立 360° 腹腔壓力罩住腰椎；發力將槓鈴拉向肚臍下腹處時配合短促有力吐氣（不漏掉腹部核心剛性），下放控制時吸氣回滿腔壓。",
            setupAndExecution: [
              "雙腳與肩同寬踩實，採 RDL 模式屈髖使軀幹前傾約 35–45°，保持脊椎全程自然平直（不可駝背）。",
              "雙手正握略寬於肩（勾握減少二頭介入），讓槓鈴自然垂直懸於膝蓋附近。",
              "底部不彈跳，帶著爆發意圖保持手肘向斜後方牽引，把槓鈴拉向「下腹與肚臍之間」，胸椎自然微展不聳肩。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放至手臂幾乎伸直（保持核心與背肌張力不斷裂），勿甩腰借力。"
            ],
            commonMistakes: [
              "錯誤：越做上半身抬越直（變成斜方肌聳肩划船） → 修正：鎖定 45° 俯身角度，抬直了就代表重量太重或腹壓沒了。",
              "錯誤：拉向胸口上方導致肩前擠壓 → 修正：拉向肚臍位置。"
            ],
            loadAdjustment:
              "【連練第 4 天防呆提示】：因週三剛練完腿日 A，若週四感覺下背仍有微疲勞，請直接改用 45° 胸靠上斜凳啞鈴划船（卸除腰部負荷），或先從 25–30kg 槓鈴守住 RIR 2 執行；4×12 皆穩且腹壓紮實，每次加 2.5–5kg。",
            videos: makeVideos(
              "槓鈴劃船 呼吸",
              "槓鈴劃船 背的訓練 呼吸應用",
              "Jeff Nippard barbell row",
              "搜尋「金剛熊說康復 槓鈴劃船」",
              [
                {
                  id: "qdtTTtro_To",
                  label: "金剛熊：槓鈴划船發力",
                  author: "David Miao | 金剛熊說康復",
                  title: "這樣練槓鈴劃船，背部肌肉怎麼可能練不大？"
                },
                {
                  id: "v1gatxQJ_Eo",
                  label: "動作示範：最佳划船角度",
                  author: "Jeff Nippard Clips",
                  title: "What’s the best Row variation?"
                }
              ]
            )
          },
          {
            id: "d4-incline-flye",
            name: "30° 上斜啞鈴飛鳥（極致胸肌拉伸）",
            enName: "30° Incline Dumbbell Flye",
            equipment: "6kg 或輕配重 25kg 啞鈴 × 2 ＋ 健身椅（30°）",
            targetMuscles: ["胸大肌內側與鎖骨上束（純水平內收）"],
            sets: 3,
            reps: "12–15",
            rir: "1",
            restSeconds: 80,
            tempo: "2-1-X-0",
            whyHighROI:
              "週四上肢日的精準補刀！排除三頭肌疲勞影響，純粹利用胸肌最長拉伸位置榨乾肌肥大訊號。",
            davidMiaoBreathing:
              "打開手臂時有煞車不拖戲（1.5–2.5 秒）邊吸氣下放，讓肋骨柔和向兩側打開、胸骨微抬（不可聳肩）；底部微停不彈跳，合攏時吐氣果斷收攏，感受肋骨下沉收納並「用大臂夾緊胸口」而非只是雙手碰在一起。",
            setupAndExecution: [
              "椅背調至 30°，手肘保持微彎約 20–25°（全程固定這個微彎弧度，不可變彎舉或變成臥推）。",
              "雙手像抱一棵大樹一樣有煞車不拖戲（1.5–2.5 秒）向兩側斜下方展開，下放至大臂略低於軀幹高度（感到胸肌充分拉開且肩膀舒適即停，切忌過度沉肘拉傷肩囊）。",
              "底部微停 0.5 秒不彈跳後，帶著爆發意圖用「手肘內側互相靠近」的意念果斷合攏至胸口上方約 3/4 高度即停（保留張力，啞鈴不需互撞）。"
            ],
            commonMistakes: [
              "錯誤：手肘放太低超過肩膀極限 → 修正：感覺前三角或肩囊拉扯就立刻少放 5 公分。",
              "錯誤：合攏到底部完全沒阻力 → 修正：舉到雙手距離約 15–20 公分即可停下進入下一次。"
            ],
            loadAdjustment:
              "飛鳥不需要大重量！強烈建議從 6–8kg 起手，1.5–2.5 秒有煞車下放、底部微停不彈跳並果斷合攏即可（僅在肩軌跡不穩或重量封頂時才用 3–4 秒慢離心工具）；全部 3×15 都能完美控制底部停頓再加 1–2kg。",
            videos: makeVideos(
              "胸大肌 解剖 飛鳥",
              "胸大肌 功能性 臥推",
              "Jeff Nippard dumbbell flye form",
              "搜尋「金剛熊說康復 上胸」",
              [
                {
                  id: "rk8YayRoTRQ",
                  label: "動作示範：上斜飛鳥修正",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "FIX THESE Dumbbell Chest Fly Mistakes!"
                },
                {
                  id: "kmMa07SWcto",
                  label: "金剛熊：精準刺激上胸",
                  author: "David Miao | 金剛熊說康復",
                  title: "想精準練大上胸？這樣做啞鈴臥推才有效！"
                }
              ]
            )
          },
          {
            id: "d4-rear-delt",
            name: "胸靠上斜凳啞鈴後束飛鳥",
            enName: "Chest-Supported Rear Delt Flye",
            equipment: "6kg 可調式啞鈴 × 2 ＋ 健身椅（30°–45°）",
            targetMuscles: ["後三角肌", "肩胛外展穩定"],
            sets: 3,
            reps: "14–18",
            rir: "0–1",
            restSeconds: 65,
            tempo: "2-0-X-1",
            whyHighROI:
              "利用 6kg 輕啞鈴精準雕琢經常被忽略的後三角肌，打造 3D 立體圓潤肩部，並徹底避免站姿俯身甩腰代償。",
            davidMiaoBreathing:
              "胸口輕貼 30° 斜凳，吐氣收好肋骨；舉起啞鈴時順暢吐氣並想像「把拳頭往左右兩側牆壁遠遠甩出去（往外擴張而非往中間死夾肩胛骨）」，這樣斜方肌才不會搶走後束的工作！",
            setupAndExecution: [
              "趴於 30°–45° 斜凳上，雙手各持輕配重啞鈴（3–6kg），掌心朝向後方或採對握微內旋。",
              "保持手肘微彎，底部不晃動彈跳，手臂帶著果斷意圖朝身體斜側方約 45°–60°（而非死往正後方）向外掃開。",
              "舉到與地面平行即可停頓 0.5–1 秒感受肩膀正後方發酸發脹，有煞車控制 1.5–2.5 秒回底部（不彈跳、留張力不碰在一起）。"
            ],
            commonMistakes: [
              "錯誤：死命把兩片肩胛骨夾緊 → 修正：肩胛微動即可，重點是把手臂「往遠處畫大圓」。",
              "錯誤：用太重（超過 6kg）只能甩起來 → 修正：降到 3–4kg 感受純粹後束發熱。"
            ],
            loadAdjustment:
              "從 3–4kg 起手，做到 3×18 毫無聳肩後才升至 5–6kg。",
            videos: makeVideos(
              "後三角 三角肌",
              "後束 飛鳥 肩胛",
              "Jeff Nippard rear delt fly dumbbell",
              "搜尋「金剛熊說康復 三角肌後束」",
              [
                {
                  id: "sIQNCJ6Xwsk",
                  label: "動作示範：胸靠後束飛鳥",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Chest-Supported Rear Delt Fly"
                },
                {
                  id: "Ku2Ew37vRvM",
                  label: "金剛熊：後束往後拉解析",
                  author: "David Miao | 金剛熊說康復",
                  title: "練半天肩膀沒感覺？別再從身前划船了，往後拉才是正解！"
                }
              ]
            )
          },
          {
            id: "d4-arm-superset",
            name: "拮抗超級組：啞鈴鎚式彎舉 ＋ 仰臥啞鈴碎顱者",
            enName: "Superset: Hammer Curl + DB Skull Crusher",
            equipment: "25kg 或 6kg 可調式啞鈴 × 2 ＋ 健身椅（平放）",
            targetMuscles: ["肱橈肌與肱肌（增厚手臂側面）", "肱三頭肌外側與內側頭"],
            sets: 3,
            reps: "10–14（兩動作連做）",
            rir: "1",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "二頭與三頭互為拮抗肌！採超級組輪流刺激不只能把上肢日壓縮進 80 分鐘內，還能促進手臂交互抑制與充血泵感，效率翻倍。",
            davidMiaoBreathing:
              "【鎚式彎舉】站或坐姿建立足底與腹壓，1.5–2.5 秒有煞車下放吸氣（底部不彈跳），帶著爆發意圖果斷向上彎舉同時吐氣，手腕全程如握鐵鎚保持剛性中立，不晃腰。【碎顱者】仰臥平凳吐氣壓低肋骨，1.5–2.5 秒有煞車下放吸氣至太陽穴/頭頂兩側（上臂略微往後斜 15° 保持持續張力、底部不彈跳），吐氣帶著爆發意圖伸直雙臂。",
            setupAndExecution: [
              "動作 A（鎚式彎舉）：雙手對握（掌心相對）啞鈴，手肘固定於身側，舉至肩前高度微停，控制下放至完全伸直（可強化前臂外緣與二頭厚度）。做完 10–14 下。",
              "不休息直接仰躺平板凳進入動作 B（碎顱者）：雙手對握舉起啞鈴並讓上臂略往頭頂方向後傾約 15°。",
              "保持上臂固定不動，僅彎曲手肘將啞鈴放至耳朵兩側上方深層拉伸三頭肌，再發力推直回到原斜角度。",
              "兩動作都完成後休息 90 秒，重複 3 輪。"
            ],
            commonMistakes: [
              "錯誤：碎顱者上臂完全垂直 90° 導致頂端零阻力 → 修正：將上臂往頭後方微傾 15°。",
              "錯誤：鎚式彎舉前後甩腰 → 修正：背靠牆或靠高椅背嚴格執行。"
            ],
            loadAdjustment:
              "兩動作通常可用接近的重量（例如單手 8–12kg 起跳），節省大量換片時間！任一動作先失守借力時就停組。",
            videos: makeVideos(
              "手臂 二頭 三頭 握力",
              "鎚式彎舉 三頭 肘痛",
              "Jeff Nippard hammer curl skull crusher dumbbell",
              "搜尋「金剛熊說康復 握力 彎舉」",
              [
                {
                  id: "lmIo_gVE8T4",
                  label: "動作 A：啞鈴鎚式彎舉",
                  author: "TylerPath",
                  title: "How to make dumbbell hammer curls BETTER"
                },
                {
                  id: "iuYB_fLp26Q",
                  label: "動作 B：啞鈴碎顱者",
                  author: "Hazzytrainer",
                  title: "5 Steps to Perfect Dumbbell Skullcrushers"
                },
                {
                  id: "VJtS3fw3IdU",
                  label: "金剛熊：手腕力線保護",
                  author: "David Miao | 金剛熊說康復",
                  title: "二頭肌沒感覺？別再甩大重量了，先看看你的手腕！"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "上肢綜合日降壓 ＋ 性功能專項整合（5 + 10 分鐘）",
          detail:
            "胸大肌靠門框溫和伸展各 30 秒 ＋ 雙手過頭拉伸三頭各 30 秒 ＋ 仰臥 90-90 慢吐氣呼吸 8 次；接著直接銜接週四 10 分鐘「髖骨盆彈性活化」（骨盆時鐘＋青蛙式＋半跪髖屈肌），順便舒緩週三腿日緊繃。"
        }
      },

      {
        id: "day-5",
        code: "LOWER",
        title: "Day 5｜腿日 B（臀腿後側鏈＋單邊穩定）",
        subtitle: "彈力帶複合突破 50kg 上限 × 腳跟墊高股四頭 × 單邊抗旋轉骨盆力",
        recommendedDay: "週五 19:15–20:40",
        estimatedMinutes: 85,
        focusMuscles: ["膕繩肌與臀大肌", "股四頭深蹲深度", "單邊骨盆穩定", "核心抗旋轉"],
        prepRoutine: [
          {
            name: "雙按摩球豎脊肌放鬆 ＋ 單球臀肌激痛點釋放",
            duration: "4 分鐘",
            tools: "雙按摩球 ＋ 單按摩球",
            detail:
              "坐靠牆用雙按摩球從中背沿脊椎兩側鬆動至上腰（勿壓腰椎骨），再坐姿用單按摩球滾壓臀中肌與梨狀肌各 45 秒，解除週三腿日累積的後側張力。",
            videos: makeVideos(
              "臀肌 梨狀肌 放鬆",
              "下背 臀部 放鬆",
              "glute medius piriformis ball release",
              "搜尋「金剛熊說康復 臀部不對稱」",
              [
                {
                  id: "RpV2HNsOBro",
                  label: "金剛熊：改善臀部不對稱",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀部出現不對稱？4個訓練動作教你改善"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "金剛熊：臀部肌群活化",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          },
          {
            name: "靠椅 90-90 呼吸 ＋ 翹臀圈徒手深蹲與髖鉸鏈",
            duration: "4 分鐘",
            tools: "普通椅子 ＋ 翹臀圈",
            detail:
              "5 次 90-90 呼吸重建腹壓與盆底彈性後，執行 10 次徒手髖鉸鏈＋10 次翹臀圈深蹲，確認今日髖關節滑順無卡頓。",
            videos: makeVideos(
              "骨盆 深蹲 呼吸",
              "髖關節 骨盆歸位 熱身",
              "hip hinge warmup glute loop",
              "搜尋「金剛熊說康復 深蹲前必做」",
              [
                {
                  id: "nrZmaXvFKfM",
                  label: "金剛熊：骨盆瞬間歸位",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲前必做！這個熱身讓你的骨盆瞬間歸位！"
                },
                {
                  id: "AnvRX080sR4",
                  label: "90-90 呼吸動作示範",
                  author: "Athletic Edge Physical Therapy",
                  title: "90/90 Wall Breathing"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d5-banded-rdl",
            name: "彈力帶複合阻力槓鈴硬舉／RDL",
            enName: "Banded Barbell Romanian Deadlift",
            equipment: "啞鈴組接成槓鈴（最高 ~50kg）＋ 45kg 彈力帶",
            targetMuscles: ["膕繩肌", "臀大肌（頂峰與離心雙重高張力）", "下背穩定"],
            sets: 4,
            reps: "8–10",
            rir: "2",
            restSeconds: 150,
            tempo: "2-1-X-0",
            whyHighROI:
              "神級居家破限組合！單靠 50kg 槓鈴對有經驗的練者可能不夠重，把 45kg 彈力帶踩在腳底並繞過槓鈴兩側，能在起身鎖定階段額外疊加大量張力，把居家器材效能搾到極限。",
            davidMiaoBreathing:
              "務必遵守 David Miao 硬舉內壓原則：起槓前站直先做 360° 吸氣灌滿腹腔（不要在底部圓背時才倉促吸氣！），維持核心氣囊保護脊椎有煞車不拖戲下放 1.5–2.5 秒、底部不彈跳；帶著爆發意圖伸髖拉起過膝蓋最重區間後吐氣，站直完全吐氣並重新吸氣進入下一次，嚴禁連做 8 下全程悶死氣造成內壓暴衝傷害盆底肌。",
            setupAndExecution: [
              "將 45kg 彈力帶兩端分別套上槓鈴左右兩側（接近槓片內側），雙腳與肩同寬直接踩穩彈力帶中段（足底三點踩實壓住帶子防止滑動）。",
              "若彈力帶張力過強，先不加滿槓片，以 20–30kg 槓鈴＋彈力帶開始測試軌跡。",
              "屈髖後推臀部、膝蓋微彎鎖定 15°，有煞車不拖戲（1.5–2.5 秒）讓槓鈴貼緊腿部滑至小腿上段微停 0.5 秒（不彈跳），再帶著爆發意圖伸髖推回站直（只有已達 50kg＋彈力帶仍太輕封頂時才啟用 3–4 秒慢離心工具）。"
            ],
            commonMistakes: [
              "錯誤：在底部鬆掉核心憋氣死硬拉 → 修正：每次下放前都在頂端建立好完整腔壓。",
              "錯誤：彈力帶沒踩對稱導致兩側拉力不均 → 修正：雙腳踩點距中心等寬。"
            ],
            loadAdjustment:
              "【連練第 5 天防呆原則】：因距週三腿日 A 僅 48 小時，本項嚴守 RIR 2（不拼力竭）！先用空接桿＋彈力帶試做 1 組暖身確認張力平滑；主訓練從 25–30kg 槓鈴＋彈力帶起跳，全做滿 4×10 且腰部零緊繃後每次增加 2.5–5kg 槓片。",
            videos: makeVideos(
              "硬拉 呼吸 盆底肌",
              "硬拉 內傷 呼吸",
              "banded barbell RDL form",
              "搜尋「金剛熊說康復 硬拉 呼吸」",
              [
                {
                  id: "jaRAR9l1e2o",
                  label: "動作示範：彈力帶槓鈴 RDL",
                  author: "RZN Athletics",
                  title: "Banded Romanian Deadlift Demo"
                },
                {
                  id: "tzEtyLbWOTg",
                  label: "金剛熊：硬拉告別腰酸",
                  author: "David Miao | 金剛熊說康復",
                  title: "直腿硬拉別把腰挺太直！告別彈響髖與站立腰酸！"
                },
                {
                  id: "exZXpneZqNI",
                  label: "金剛熊：硬拉與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
                }
              ]
            )
          },
          {
            id: "d5-heel-squat",
            name: "腳跟墊高高腳杯深蹲",
            enName: "Heel-Elevated Goblet Squat",
            equipment: "25kg 可調式啞鈴 × 1 ＋ 穩固墊高物（約 2–3cm 硬木板或槓片）",
            targetMuscles: ["股四頭肌極致拉伸與刺激（膝蓋前推最大化）"],
            sets: 3,
            reps: "10–14",
            rir: "1–2",
            restSeconds: 120,
            tempo: "2-1-X-0",
            whyHighROI:
              "許多亞洲男性受限於足踝背屈角度，普通深蹲蹲不深或易圓腰。腳跟墊高 2–3 公分能立刻釋放踝關節限制，讓膝蓋大幅安全前移、上半身更直立，帶來極致的股四頭肌刺激且保護腰椎！",
            davidMiaoBreathing:
              "David Miao 也曾專門解析足踝距骨卡頓造成的深蹲問題。墊高腳跟後仍要確保「大腳趾球與小腳趾球踩死地面」，頂端吸滿 360° 腹壓有煞車不拖戲下蹲 1.5–2.5 秒到底部大腿貼緊小腿，微停 0.5 秒不彈跳，帶著爆發意圖推起過半後吐氣。",
            setupAndExecution: [
              "找兩塊等厚、防滑穩固的硬墊或扁平槓片墊在雙腳腳跟下方約 2–3 公分（前腳掌踩實地面）。",
              "雙手捧高腳杯啞鈴緊貼胸前，手肘微朝下夾住。",
              "有煞車不拖戲（1.5–2.5 秒）垂直下蹲到底部最深處（骨盆依然保持正位不眨眼），微停 0.5 秒感受股四頭極致拉開且底部不彈跳，再帶著爆發意圖推起。"
            ],
            commonMistakes: [
              "錯誤：墊太高導致前腳掌重心滑動 → 修正：墊高 2–3 公分即可，務必防滑穩固。",
              "錯誤：底部急促反彈 → 修正：保持 1.5–2.5 秒有煞車下放＋0.5 秒底部微停（只有在動作失控修軌跡或 25kg 封頂時，才把 3–4 秒慢離心拿出來當工具用）。"
            ],
            loadAdjustment:
              "建議 14–20kg 起跳；因底部行程極深，會比平地高腳杯感覺重很多！做滿 3×14（RIR 1–2）再逐步加重量至 25kg。",
            videos: makeVideos(
              "蹲不下去 足踝",
              "深蹲 膝蓋痛 距骨",
              "Jeff Nippard heel elevated goblet squat",
              "搜尋「金剛熊說康復 蹲不下去 足踝」",
              [
                {
                  id: "RUXLuZ_GLrE",
                  label: "動作示範：腳跟墊高深蹲",
                  author: "nutritioneering",
                  title: "Heel Elevated Goblet Squat For Blasting Quads"
                },
                {
                  id: "-Nnwk8lcXZE",
                  label: "金剛熊：足踝卡死解法",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲下不去腳踝總卡死？練腿前先搞小腿，足背屈暴漲30度！"
                }
              ]
            )
          },
          {
            id: "d5-reverse-lunge",
            name: "啞鈴向後跨步弓箭步",
            enName: "Dumbbell Reverse Lunge",
            equipment: "25kg 可調式啞鈴 × 2",
            targetMuscles: ["臀大肌", "股四頭肌", "單腳動態平衡與步態整合"],
            sets: 3,
            reps: "10–12 / 側",
            rir: "1–2",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "相較向前跨步弓箭步，向後跨步（Reverse Lunge）對膝關節剪力極低，同時將重心集中在固定不動的前腳臀部與股四頭，非常契合動態步態與骨盆控制訓練。",
            davidMiaoBreathing:
              "站立前先對齊前腳足底三點；吸氣緩緩向後跨出一大步（跨在與骨盆同寬的軌道上，勿走鋼索），身體保持微前傾 10°、核心腹壓不散；前腳發力踩穿地板站回併步時吐氣。",
            setupAndExecution: [
              "雙手各持啞鈴垂於身側，肩膀下沉不聳肩。",
              "單腳向後跨步並有煞車不拖戲（1.5–2.5 秒）下放，直到雙膝各彎曲呈約 90°（後膝輕輕懸停在瑜珈墊上方 2 公分，不要重摔撞地或彈跳）。",
              "重心 85% 留在前腳足底，前腳臀與大腿帶著爆發意圖踩穿地板拉回身體回到雙腳並立。"
            ],
            commonMistakes: [
              "錯誤：靠後腳大力往前蹬回 → 修正：想像用前腳腳跟與全腳掌把身體往前上方拖回來。",
              "錯誤：跨步太窄導致左右搖晃 → 修正：雙腳維持平行兩條鐵軌寬度。"
            ],
            loadAdjustment:
              "建議雙手各 10–14kg 起跳；可採單側做完一組或左右交替執行，全部穩做 3×12/側（RIR 1–2）後再各加 2kg。",
            videos: makeVideos(
              "步態 膝痛 骨盆",
              "弓箭步 膝蓋痛 步態",
              "reverse lunge dumbbell form glute focus",
              "搜尋「金剛熊說康復 足踝訓練」",
              [
                {
                  id: "J9MpoAQCjos",
                  label: "動作示範：向後跨步弓箭步",
                  author: "The Strength Center",
                  title: "Dumbbell Reverse Lunge"
                },
                {
                  id: "GN4ZvkKJ55M",
                  label: "金剛熊：足踝穩定與發力",
                  author: "David Miao | 金剛熊說康復",
                  title: "如何讓足踝功能訓練的效果更高效？"
                }
              ]
            )
          },
          {
            id: "d5-sl-bridge",
            name: "單腿負重臀橋／椅子抬腳臀橋 ＋ 翹臀圈",
            enName: "Single-Leg / Feet-Elevated Glute Bridge",
            equipment: "單隻啞鈴（置於髖部）＋ 普通椅子（選配抬腳）＋ 翹臀圈 ＋ 瑜珈墊",
            targetMuscles: ["單側臀大肌（修復左右大小與發力不對稱）", "膕繩肌"],
            sets: 3,
            reps: "12–15 / 側",
            rir: "1",
            restSeconds: 75,
            tempo: "2-0-X-1",
            whyHighROI:
              "徹底利用普通椅子與翹臀圈！單腿負重能讓輕重量也產生巨大單側臀肌刺激，並精準修正日常翹腳或站三七步引起的骨盆旋轉與臀部不對稱。",
            davidMiaoBreathing:
              "仰躺屈膝，先吐氣把下肋骨與腰部輕壓平瑜珈墊；發力前吸氣準備，吐氣時先輕輕向上喚醒盆底肌、再用單側臀大肌頂起骨盆（切記不要頂成腰椎拱橋！），頂峰停 1 秒保持兩側骨盆完全水平。",
            setupAndExecution: [
              "仰躺瑜珈墊，一腳踩實地面（或將腳跟踩在穩固的普通椅子邊緣增加伸髖幅度），另一腿屈膝抬起不幫忙。",
              "把一隻啞鈴橫放在工作側的腹股溝髖摺痕上（墊摺疊毛巾），另一手扶穩。",
              "吐氣以工作腳腳跟發力帶著爆發意圖頂起臀部至軀幹與大腿呈直線，停頓 1 秒夾臀，有煞車控制 1.5–2.5 秒回地面（輕觸不彈跳即起）。"
            ],
            commonMistakes: [
              "錯誤：非工作側骨盆往下掉歪斜 → 修正：想像肚臍前放了一杯水，推起過程中不能灑出來。",
              "錯誤：大腿後側抽筋 → 修正：檢查是否只用腳尖踩或把腳放太遠，將腳拉近屁股一些。"
            ],
            loadAdjustment:
              "先從「徒手單腿抬腳臀橋」找準發力感！一旦能穩做 3×15 且無抽筋腰痠，才把 6–15kg 啞鈴放上工作側髖部逐步遞增。",
            videos: makeVideos(
              "臀部不對稱 臀橋",
              "4個訓練動作改善臀部不對稱",
              "single leg glute bridge pelvic stability",
              "搜尋「金剛熊說康復 改善臀部不對稱」",
              [
                {
                  id: "91EUeiZsSNc",
                  label: "動作示範：單腿負重臀橋",
                  author: "Ignite Phyzio & Sports Performance",
                  title: "Dumbbell Single Leg Glute Bridge"
                },
                {
                  id: "RpV2HNsOBro",
                  label: "金剛熊：改善臀部不對稱",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀部出現不對稱？4個訓練動作教你改善"
                }
              ]
            )
          },
          {
            id: "d5-band-hamstring",
            name: "彈力帶／瑜珈墊滑行腿後勾",
            enName: "Band / Slider Hamstring Curl",
            equipment: "45kg 彈力帶（低點固定）或光滑地板＋毛巾雙腳滑行",
            targetMuscles: ["膕繩肌（膝屈曲功能，補齊 RDL 沒練到的肌肉頭）"],
            sets: 3,
            reps: "12–15",
            rir: "0–1",
            restSeconds: 75,
            tempo: "2-0-X-1",
            whyHighROI:
              "膕繩肌既有「伸髖（RDL）」也有「屈膝（腿後勾）」功能！研究證實加入膝屈曲動作才能完整刺激股二頭肌短頭與整體大腿後側，居家用彈力帶或滑行毛巾就能完美取代健身房俯臥腿彎舉機。",
            davidMiaoBreathing:
              "執行滑行腿後勾（臀橋姿勢下將腳跟滑出再勾回）時，務必先吐氣收緊肋骨與臀肌維持骨盆中立，不可讓腰部下掉！滑出伸直時吸氣有煞車控制 1.5–2.5 秒（底部不鬆掉反彈），以大腿後側帶著爆發意圖勾回時吐氣收縮。",
            setupAndExecution: [
              "【滑行版（最推薦且無需錨點）】：穿襪子或腳跟踩兩條小毛巾在光滑地板，先仰躺於瑜珈墊末端。",
              "抬起臀部離開地面約 10 公分進入低位臀橋（保持骨盆後傾、不頂腰）。",
              "有煞車不拖戲地控制 1.5–2.5 秒將雙腳腳跟往前滑出去直到腿接近伸直（臀部全程不碰地、底部不鬆掉反彈），再以大腿後側帶著爆發意圖果斷勾回起始位置（初期想先練控制時，才短暫用 3–4 秒慢離心當修正工具）！",
              "若覺得太難，可改為俯臥在墊上，將 45kg 彈力帶套在穩固椅腳/重啞鈴上另一端套腳踝做俯臥彈力帶腿後勾。"
            ],
            commonMistakes: [
              "錯誤：滑出去時腰部過度反弓 → 修正：收緊下腹保持骨盆微後傾，臀部離地 5–10 公分即可。",
              "錯誤：只用離心放出去、不用勾回來（若初期力氣不足可先練離心滑出，落地再收回）。"
            ],
            loadAdjustment:
              "離心滑行版極重！初期可雙腳同時做滿 10 下、或「雙腳滑出→單腳協助收回」；熟練做滿 3×15 後可進階成單腳滑行腿後勾。",
            videos: makeVideos(
              "膕繩肌 膝痛",
              "大腿後側 滑行 臀橋",
              "slider hamstring curl supine bridge form",
              "搜尋「金剛熊說康復 膕繩肌」",
              [
                {
                  id: "hDZFKJT6nvM",
                  label: "動作示範：毛巾滑行腿後勾",
                  author: "Army Football S&C",
                  title: "Towel Hamstring Curl"
                },
                {
                  id: "jemTnhf8xOE",
                  label: "金剛熊：膕繩肌功能解剖",
                  author: "David Miao | 金剛熊說康復",
                  title: "腘繩肌：被忽視的全身功能核心與解剖奧秘"
                }
              ]
            )
          },
          {
            id: "d5-pallof-plank",
            name: "彈力帶帕洛夫抗旋轉推舉 ＋ 側棒式",
            enName: "Band Pallof Press + Side Plank",
            equipment: "45kg 彈力帶（門框腰際固定）＋ 瑜珈墊",
            targetMuscles: ["腹斜肌", "腹橫肌 360° 環狀張力", "臀中肌"],
            sets: 3,
            reps: "10–12 次 ＋ 側棒 25 秒 / 側",
            rir: "1–2",
            restSeconds: 60,
            tempo: "2-2-1-0",
            whyHighROI:
              "把核心從前後穩定擴展到「抗旋轉＋抗側屈」3D 立體保護，大幅降低日常扭腰閃腰風險與改善高低肩、骨盆側傾。",
            davidMiaoBreathing:
              "【帕洛夫推舉】雙腳踩實、膝微屈、吐氣把肋骨關進腹腔；吸氣雙手握彈力帶靠胸前，慢吐氣同時將雙手往前推出去抵住帶子的側拉旋轉力（停住 2 秒完整吐氣不憋氣，感受整圈腰腹像鐵桶一樣收緊），吸氣收回。",
            setupAndExecution: [
              "彈力帶固定在約肚臍高度，側身站立往外走幾步建立適度側面張力，雙手抱住彈力帶於胸骨前。",
              "吐氣前推手臂至完全伸直並停住 2 秒（軀幹像石雕一樣絲毫不可被彈力帶拉偏），重複 10–12 下。",
              "接著直接躺上瑜珈墊做同側手肘支撐「側棒式」25 秒（維持耳肩髖踝一直線，鼻吸口吐不斷氣），再換另一側。"
            ],
            commonMistakes: [
              "錯誤：推手時身體歪向彈力帶方向或聳肩 → 修正：走近半步減輕張力，先保品質。",
              "錯誤：側棒式臀部往後翹或往下垂 → 修正：收緊臀部把髖部往前推平。"
            ],
            loadAdjustment:
              "帕洛夫以「完全抗旋轉不偏斜＋順暢呼吸」為準；穩做 3×12 後可將側棒式延長至 35–40 秒或採用雙腳前後離地抬上腳版本。",
            videos: makeVideos(
              "骨盆歪斜 高低肩 呼吸",
              "帕洛夫 側棒式 核心 呼吸",
              "Squat University pallof press McGill side plank",
              "搜尋「金剛熊說康復 肋骨外翻 核心」",
              [
                {
                  id: "y1fOBVtANdM",
                  label: "動作 A：彈力帶帕洛夫推舉",
                  author: "TurnFit",
                  title: "How to do a Standing Banded Pallof Press"
                },
                {
                  id: "C89EKtI8a3o",
                  label: "動作 B：McGill 側棒式",
                  author: "Squat University",
                  title: "The McGill Big 3 (HOW TO DO IT CORRECTLY)"
                },
                {
                  id: "3J1UW-DU0u4",
                  label: "金剛熊：核心力線收緊",
                  author: "David Miao | 金剛熊說康復",
                  title: "別再死磕卷腹了！壓住大腳趾輕鬆解決肋骨外翻"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "腿日 B 降壓收操（5 分鐘）",
          detail:
            "仰臥抱單膝轉體拉伸臀部各 30 秒 ＋ 嬰兒式深吸慢吐 8 次，徹底鬆開後側鏈與腰椎；準備迎接週六趣味拳擊日。"
        }
      },

      {
        id: "day-6",
        code: "BOXING",
        title: "Day 6｜爆發力高強度間歇拳擊（Boxing HIIT＋排酸放鬆）",
        subtitle: "指定拳擊雙模式（15m 爆汗跟練＋20s/30s 真爆發衝刺）× David Miao 拳擊力學 4 鐵則",
        recommendedDay: "週六白天 10:00–17:30（避開睡前 3 小時）",
        estimatedMinutes: 40,
        focusMuscles: ["全身旋轉鏈爆發力（足底→髖→胸椎→前鋸肌）", "無氧磷酸/糖酵解系統", "VO2max 心肺與排酸"],
        boxingReview: {
          title: "🔬 指定影片《15分鐘拳擊暴汗燃脂》科學審查報告（Erik 埃里克 · zJgWHjM1ea8）",
          verdict: "定位：中高強度燃脂拳擊有氧（Cardio Boxing / METCON），尚未單獨達「純無氧爆發力 HIIT」標準",
          pros: [
            "全程「無跑跳」踩點設計：居家不震樓，且完全避開波比跳、開合跳對膝踝與骨盆底肌造成的劇烈向下剪力衝擊。",
            "高趣味性與動作不重複：極易進入 Zone 3–4 高心率區間，對週一～五重訓後的主動排酸與全身協調極為友善。"
          ],
          gap: [
            "作休比限制：原片節奏約 45 秒出拳 / 10 秒休息（4.5 : 1）。真正的「爆發力（ATP-CP 系統）」需要 15–30 秒極限出拳速度（85–95% 強度）搭配 1:1～1:2 恢復，否則第 3 分鐘後肌肉來不及回補能量，出拳會自然降速成有氧耐力。"
          ],
          solution: "我們替您設計「雙模式並存」：模式 A 直接內嵌您喜歡的影片並加入「最後 20 秒 90% 全力衝刺」升級法；模式 B 則提供本頁互動式 20s/30s、30s/30s 純爆發力 HIIT 計時器，讓您看興趣跟練也能練出真正拳擊爆發力！"
        },
        boxingBiomechanics: [
          {
            id: "bx-rule-1",
            title: "鐵則 1｜足底三點蹬地旋轉 → 帶動骨盆與胸椎螺旋傳導",
            detail: "絕不用純手臂亂揮！後手直拳（Cross）與勾拳（Hook）的力量來自「後腳前掌蹬地旋轉＋同側髖部前送＋胸椎中段靈活旋轉」，讓力量從地板經核心螺旋射向拳面。",
            videos: makeVideos(
              "胸椎 旋轉 足踝",
              "胸椎靈活性 足踝訓練",
              "boxing hip rotation punch power",
              "搜尋「金剛熊說康復 胸椎旋轉」與「足踝」",
              [
                {
                  id: "ubdPUivHVpI",
                  label: "金剛熊：胸椎旋轉測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                },
                {
                  id: "GN4ZvkKJ55M",
                  label: "金剛熊：足踝傳導力線",
                  author: "David Miao | 金剛熊說康復",
                  title: "如何讓足踝功能訓練的效果更高效？"
                }
              ]
            )
          },
          {
            id: "bx-rule-2",
            title: "鐵則 2｜360° 腹內壓 ＋ 出拳瞬間短促吐氣「嘶！」（鎖肋骨不外翻）",
            detail: "高速出拳若憋氣，胸腹內壓會往上衝進頭頸或往下壓迫盆底肌；若完全沒核心腔壓又會閃到腰。每次出拳擊出瞬間經齒縫短促有力吐氣（「嘶！／Tss！」），把肋骨牢牢鎖在骨盆上方。",
            videos: makeVideos(
              "肋骨外翻 核心力線",
              "改善肋骨外翻 核心",
              "boxing breathing exhale punch core",
              "搜尋「金剛熊說康復 肋骨外翻」",
              [
                {
                  id: "3J1UW-DU0u4",
                  label: "金剛熊：核心收緊力線",
                  author: "David Miao | 金剛熊說康復",
                  title: "別再死磕卷腹了！壓住大腳趾輕鬆解決肋骨外翻"
                },
                {
                  id: "cbHpVn_rAow",
                  label: "金剛熊：肋骨外翻修正",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正改善肋骨外翻的方法"
                }
              ]
            )
          },
          {
            id: "bx-rule-3",
            title: "鐵則 3｜正確握拳對位 ＋ 出拳微彎留 5–10° 絕不鎖死手肘超伸",
            detail: "空擊（Shadowboxing）沒有沙包反作用力緩衝，若為了追求響聲猛然甩直手臂，極易撞傷鷹嘴突與尺骨肌腱！務必握緊拳眼（拇指扣於食中指第二指節外）、腕關節剛性平直，擊出最遠端主動煞車保留 5–10° 微彎。",
            videos: makeVideos(
              "握拳 手肘超伸",
              "握拳關鍵 肘關節超伸",
              "boxing fist alignment prevent elbow hyperextension",
              "搜尋「金剛熊說康復 握拳關鍵」與「肘關節超伸」",
              [
                {
                  id: "xrzgUDNf9YY",
                  label: "金剛熊：握拳關鍵細節",
                  author: "David Miao | 金剛熊說康復",
                  title: "握拳關鍵？你做對了嗎？"
                },
                {
                  id: "XLJlQ3tqBWI",
                  label: "金剛熊：護肘防超伸訓練",
                  author: "David Miao | 金剛熊說康復",
                  title: "如果遇到肘關節超伸的會員，你會帶她怎麼訓練？"
                }
              ]
            )
          },
          {
            id: "bx-rule-4",
            title: "鐵則 4｜前鋸肌順勢送拳延伸 ＋ 收拳瞬間沉肩放鬆上斜方肌",
            detail: "拳擊新手最常打完 5 分鐘「肩膀痠到炸、胸卻無感」，就是因為用聳肩打拳！發力送拳靠「前鋸肌推動肩胛往前滑出」，收拳回防腮邊時立刻沉肩讓上斜方肌歸零放鬆。",
            videos: makeVideos(
              "前鋸肌 上斜方肌",
              "前鋸肌 上斜方肌緊張",
              "boxing serratus anterior punch shoulder relaxation",
              "搜尋「金剛熊說康復 前鋸肌」與「上斜方肌」",
              [
                {
                  id: "L2EZn2Ps_R8",
                  label: "金剛熊：前鋸肌送拳功能",
                  author: "David Miao | 金剛熊說康復",
                  title: "前鋸肌的主要功能，你知道是什麼嗎？"
                },
                {
                  id: "UrRL081kjOU",
                  label: "金剛熊：降上斜方肌張力",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正解決上斜方肌緊張的方法"
                }
              ]
            )
          }
        ],
        prepRoutine: [
          {
            name: "胸椎旋轉解鎖 ＋ 足底三點抓地暖身",
            duration: "2.5 分鐘",
            tools: "瑜珈墊（雙腳赤足或薄襪）",
            detail:
              "站姿微屈膝先做 8 次「胸椎轉體開合」（骨盆朝前不動、胸廓左右順暢旋轉），再用單腳踩實地面畫圓喚醒足底三點與腳踝蹬地彈性。",
            videos: makeVideos(
              "胸椎 旋轉 足底",
              "胸椎靈活性 足底",
              "thoracic rotation foot tripod warmup",
              "搜尋「金剛熊說康復 胸椎靈活性」",
              [
                {
                  id: "ubdPUivHVpI",
                  label: "金剛熊：胸椎旋轉測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                },
                {
                  id: "6DP1OIGy8_w",
                  label: "Squat Univ：足底三點抓地",
                  author: "Squat University",
                  title: "AMAZING Squat Tip (Tripod Foot)"
                }
              ]
            )
          },
          {
            name: "彈力帶肩袖外旋 ＋ 空拳握拳沉肩確認",
            duration: "2.5 分鐘",
            tools: "輕阻力彈力帶（選配）",
            detail:
              "做 15 下輕彈力帶肩外旋與前鋸肌前推暖開肩關節；接著擺出拳擊警戒架（雙拳輕護腮旁、雙肩下沉），試打 10 下慢速 1-2 直拳確認拳面平直、手肘微彎煞車不彈響。",
            videos: makeVideos(
              "握拳 肩袖",
              "握拳關鍵 肩袖外旋",
              "boxing shoulder warmup shadowboxing",
              "搜尋「金剛熊說康復 握拳關鍵」",
              [
                {
                  id: "7DqYesMRkzU",
                  label: "彈力帶肩袖暖身示範",
                  author: "Proformance Sports Rehab",
                  title: "Shoulder External Rotation with Band"
                },
                {
                  id: "xrzgUDNf9YY",
                  label: "金剛熊：正確握拳要領",
                  author: "David Miao | 金剛熊說康復",
                  title: "握拳關鍵？你做對了嗎？"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d6-boxing-video",
            name: "模式 A｜15 分鐘無跑跳拳擊暴汗跟練（爆發力升級操作法）",
            enName: "Erik 15-Min Cardio Boxing (Explosive Surge Protocol)",
            equipment: "徒手（建議 1.5×1.5m 空間，穿運動鞋或赤足踩瑜珈墊）",
            targetMuscles: ["心肺燃脂區間", "肩前鋸肌", "核心旋轉鏈", "下肢步伐"],
            sets: 2,
            reps: "15 分鐘完整跟練（2 輪｜每段 45s 動 / 10s 休）",
            rir: "1–2（最後 20s 衝刺至 85–90% 強度）",
            restSeconds: 10,
            tempo: "前25s對位 + 後20s極限鞭打",
            whyHighROI:
              "完美結合您的興趣與居家空間限制！透過我們設計的「前 25 秒精準踩點對位 ＋ 後 20 秒 90% 爆發加速」策略，把原本偏燃脂有氧的 45s/10s 影片直接升級成具備無氧爆發刺激的高品質訓練。",
            davidMiaoBreathing:
              "影片速度較快時最容易不知不覺憋氣聳肩！每出一拳務必配合「短促嘴吐氣（嘶！）」把腹腔瞬間收緊，換氣時用鼻子快速回氣，絕不在憋氣狀態下連續狂打。",
            setupAndExecution: [
              "直接點擊下方內嵌 YouTube 播放器開始跟練（無需跳轉其他分頁，可使用 YT 原生齒輪放慢 0.75x 熟悉組合）。",
              "【階段 1｜每組前 25 秒】：跟著 Erik 節奏踩點，檢查雙肩是否下沉、重心有無隨出拳從後腳傳到前腳。",
              "【階段 2｜每組最後 20 秒】：進入爆發力衝刺！在保持手肘微彎 5–10° 安全煞車的前提下，盡可能提高單拳初速度與轉髖收拳速度。",
              "10 秒休息切換動作時，刻意做 1 次「深鼻吸、慢口吐」把雙肩徹底放掉。"
            ],
            commonMistakes: [
              "錯誤：想追速度結果只動手臂、身體僵硬像機器人 → 修正：膝蓋保持彈性微屈，腳跟配合出拳輕微轉動。",
              "錯誤：出拳到底猛甩鎖死手肘 → 修正：想像打在空氣前方 5 公分處就用二頭肌拉回防禦。"
            ],
            loadAdjustment:
              "初期前 2 週可先全程用 75% 節奏熟悉對位與呼吸；第 3 週起落實「每段後 20 秒 90% 爆發加速」，或改用下方模式 B 執行純無氧爆發 HIIT。",
            videos: makeVideos(
              "拳擊 握拳 胸椎",
              "握拳關鍵 胸椎旋轉",
              "boxing cardio workout no jumping",
              "已直接內嵌您指定的 Erik 15 分鐘拳擊影片，可切換轉髖爆發力示範",
              [
                {
                  id: "zJgWHjM1ea8",
                  label: "🔥 指定跟練：Erik 15分鐘拳擊燃脂（無跑跳）",
                  author: "Erik埃里克",
                  title: "【瘦身衝刺】15分鐘拳擊暴汗燃脂，全程踩點，不重複無跑跳"
                },
                {
                  id: "uBSOmQ3p7pA",
                  label: "力學補充：拳擊轉髖爆發力",
                  author: "Oliver james boxing",
                  title: "Hip rotation is the key #boxing"
                }
              ]
            )
          },
          {
            id: "d6-boxing-hiit",
            name: "模式 B｜純爆發力拳擊 HIIT 自由連擊（搭配上方間歇計時器）",
            enName: "True Explosive Boxing HIIT (20s/30s or 30s/30s Protocol)",
            equipment: "徒手 ＋ 本頁內建「爆發力拳擊 HIIT 互動計時器」",
            targetMuscles: ["ATP-CP 最大出拳爆發力", "VO2max 最大攝氧量", "全身高速抗旋轉"],
            sets: 10,
            reps: "20s 全力爆發 / 30s 積極呼吸休 × 10 回合（約 8.5 分鐘）",
            rir: "0–1（每回合皆打出最快初速度）",
            restSeconds: 30,
            tempo: "90–95% 極限鞭打速度",
            whyHighROI:
              "補足 45s/10s 影片的磷酸肌酸回補缺口！20 秒極限連擊＋30 秒積極步伐調整（作休比 1 : 1.5），讓您每一回合都能維持真正的「快肌纖維徵召與爆發力輸出」，同時不壓榨週五腿日後的下肢恢復。",
            davidMiaoBreathing:
              "Work 20 秒時每記出拳都伴隨短促爆破吐氣（1-2-3 連擊＝連續三聲短促吐氣「嘶-嘶-嘶！」）；Rest 30 秒時雙手放下甩肩，做 4 次「鼻吸 3 秒、嘴慢吐 4 秒」快速回補氧氣與能量。",
            setupAndExecution: [
              "在上方「爆發力拳擊 HIIT 互動計時器」選擇『爆發衝刺 20s 動 / 30s 休（10 回合）』並按下開始。",
              "第 1–3 回合：主打【1-2 直拳連擊】前手刺拳測距 ＋ 後手直拳蹬地轉髖爆擊。",
              "第 4–6 回合：主打【1-2-3 勾拳組合】刺拳＋直拳接前手平勾拳（手肘抬至與肩同高，靠轉髖胸椎甩出）。",
              "第 7–8 回合：主打【下潛閃躲 ＋ 2-3 反擊】微屈髖下潛（不圓腰！）接後手直拳＋前手勾拳。",
              "第 9–10 回合：主打【上勾＋直拳全力終結】4 拳高速鞭打連擊，收拳立刻回護下巴。"
            ],
            commonMistakes: [
              "錯誤：休息 30 秒直接坐下不動 → 修正：保持輕微前後腳彈步與甩肩深呼吸，加速乳酸清除。",
              "錯誤：手拿啞鈴打空拳 → 修正：居家請嚴格保持「空手」高速出拳！拿啞鈴快速平推會對肩袖與肘韌帶產生危險的水平離心拉扯。"
            ],
            loadAdjustment:
              "切勿手握啞鈴出拳！提升強度請透過「縮短每拳反應時間、加大蹬地轉髖速度」，或從 20s/30s 進階到計時器內的「進階爆發 30s 動 / 30s 休 × 10 回合」。",
            videos: makeVideos(
              "拳擊 握拳",
              "拳擊 轉髖 閃躲",
              "boxing combo footwork slip counter shadowboxing",
              "參考站架護防與轉髖爆發力標準示範",
              [
                {
                  id: "UaVe5696QOU",
                  label: "動作示範：站架、直拳與閃躲力學",
                  author: "FIGHTER MECHANICS",
                  title: "Boxing Stance, Guard, Straight Punch & Evasion Mechanics Drill"
                },
                {
                  id: "uBSOmQ3p7pA",
                  label: "爆發要點：轉髖帶動重拳",
                  author: "Oliver james boxing",
                  title: "Hip rotation is the key #boxing"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "週六拳擊後最佳整合收操｜10 分鐘髖骨盆專項 ＋ 10 分鐘滾筒全身釋放",
          detail:
            "趁拳擊後全身體溫與血流量最高的黃金窗口，立刻轉至「呼吸與性功能專區」完成每週第 3 次【10 分鐘髖骨盆彈性與血流整合（骨盆時鐘臀橋＋青蛙式＋半跪髖屈肌）】，再用按摩滾筒與花生球放鬆胸椎、闊背與臀腿 10 分鐘，幫週一～五連練徹底排酸。"
        }
      }
    ],

    sexualHealthAndBreathing: {
      badge: "David Miao 盆底肌彈性康復 × 泌尿醫學實證",
      title: "呼吸整合與男性性功能強化計畫",
      overview:
        "多數男性一談到增強性功能（勃起硬度維持、延緩早洩控制、骨盆循環），就盲目上網猛夾「凱格爾運動」，結果卻越練越緊繃、甚至出現會陰痠脹、射精過快或排尿不順。David Miao（苗振）在《盆底肌寶典》與頻道教學中一再破除迷思：**健康的盆底肌必須具備「彈性（Elasticity）」——能強力收縮，更能完全放鬆延展！**",
      myths: [
        {
          myth: "迷思 1：天天狂做凱格爾用力夾越久越好？",
          truth:
            "錯！長期久坐與壓力本身就常讓男性盆底肌處於「過度緊繃（高張力 Hypertonic）」狀態。一味死夾會讓肌肉彈性喪失、靜脈回流與充血效率反而變差。必須「先學會吸氣放鬆（反向凱格爾），再做精準收縮」。"
        },
        {
          myth: "迷思 2：練凱格爾時順便夾緊屁股、夾大腿、憋氣更有感？",
          truth:
            "錯！夾緊臀大肌、大腿內收肌或悶氣下壓，會讓大肌群搶走神經訊號，甚至用錯誤腹壓向下壓迫盆底。正確做法是全程大腿與臀部完全柔軟放鬆，單純讓會陰深層隨呼吸細膩收放。"
        },
        {
          myth: "迷思 3：性能力只靠盆底肌局部？",
          truth:
            "錯！勃起依賴「一氧化氮血管擴張微循環（Zone 2 有氧）」與「副交感神經主導（慢吐氣減壓）」，射精控制更取決於「交感神經過度亢奮時能不能透過呼吸降頻」以及「髖骨盆關節不過度僵硬」。"
        }
      ],
      dailyRoutine: {
        title: "每日必做｜5 分鐘盆底肌彈性與神經重置（建議睡前 22:50 執行）",
        duration: "5 分鐘",
        frequency: "每天 1 次（高強度重訓後接睡前儀式效果最佳）",
        drills: [
          {
            id: "sh-9090",
            name: "1. 椅子 90-90 橫膈膜–盆底肌活塞呼吸（雙向彈性核心）",
            duration: "2 分鐘（約 10–12 個呼吸循環）",
            tools: "普通椅子 ＋ 瑜珈墊",
            steps: [
              "仰躺瑜珈墊，小腿平放普通椅子（髖膝呈 90°），雙手放鬆放側肋骨，大腿與臀部 100% 鬆軟。",
              "【吸氣 4 秒（反向凱格爾／放鬆）】：用鼻緩慢吸氣，想像氣體穿過橫膈膜一路溫柔灌進骨盆底部，會陰處（肛門與睪丸之間）自然像降落傘一樣微微向下展開鬆開。",
              "【吐氣 6 秒（協同輕提）】：嘴巴微噘緩慢吐氣，感受下肋骨下沉、下腹溫柔收攏，會陰處順著橫膈膜上升「像輕輕吸起一顆藍莓般往上微提（僅用 40–50% 柔力，不死夾）」。"
            ],
            benefit:
              "建立橫膈膜與盆底肌的上下聯動反射，並用 6 秒慢吐氣快速啟動副交感神經（實戰時能運用此節奏降低興奮衝動、延緩射精反射）。",
            videos: makeVideos(
              "盆底肌 呼吸 凱格爾",
              "盲目練凱格爾 盆底肌 呼吸",
              "reverse kegel diaphragmatic breathing male pelvic floor",
              "搜尋「金剛熊說康復 盆底肌 呼吸」",
              [
                {
                  id: "GRXxc0MMOJM",
                  label: "金剛熊：盆底肌上提動作",
                  author: "David Miao | 金剛熊說康復",
                  title: "上提盆底肌，就只需要一個訓練動作！"
                },
                {
                  id: "AnvRX080sR4",
                  label: "動作示範：90-90 活塞呼吸",
                  author: "Athletic Edge Physical Therapy",
                  title: "90/90 Wall Breathing"
                }
              ]
            )
          },
          {
            id: "sh-reverse-kegel",
            name: "2. 快樂嬰兒式／寬膝嬰兒式深層反向凱格爾",
            duration: "1.5 分鐘（8 個深呼吸）",
            tools: "瑜珈墊",
            steps: [
              "採跪姿寬膝嬰兒式（雙膝打開比肩寬、腳趾相碰、額頭枕在雙手背上）或仰躺抓腳趾「快樂嬰兒式」。",
              "每次鼻吸 4 秒時，刻意把注意力放在骨盆底與肛門周圍，想像坐骨兩側微微打開、盆底肌徹底融化放鬆。",
              "吐氣 6 秒時保持這種完全鬆軟不憋氣的狀態。"
            ],
            benefit:
              "徹底解除上班久坐與深蹲硬舉後累積的盆底高張力痙攣，釋放骨盆底神經與血管壓迫，對減緩頻尿與提升充血順暢度極關鍵。",
            videos: makeVideos(
              "盆底肌 放鬆 凱格爾",
              "盆底肌 彈性 放鬆",
              "happy baby pose pelvic floor relaxation male",
              "搜尋「金剛熊說康復 盆底肌 彈性」",
              [
                {
                  id: "3ja3BkxJpVk",
                  label: "動作示範：男性盆底舒張呼吸",
                  author: "Freedom Physical Therapy Services",
                  title: "Male Pelvic Tip Diaphragmatic Breathing"
                },
                {
                  id: "YCNOLKrWNqU",
                  label: "金剛熊：為何不能盲目提肛",
                  author: "David Miao | 金剛熊說康復",
                  title: "天天提肛越練越鬆？盲目練凱格爾，小心漏尿又下垂！"
                }
              ]
            )
          },
          {
            id: "sh-dual-kegel",
            name: "3. 精準雙模式凱格爾（慢縮耐力 ＋ 快縮爆發）",
            duration: "1.5 分鐘",
            tools: "瑜珈墊（仰躺屈膝）",
            steps: [
              "仰躺屈膝雙腳踩地，全身尤其大腿內側與屁股保持完全鬆軟（可用一手輕摸屁股確認沒緊繃）。",
              "【模式 A｜慢縮耐力 6 次】：吐氣時輕提會陰（想像中斷尿流＋將陰莖根部往內微拉，力道僅 60–70%），維持正常呼吸不憋氣撐住 5 秒 → 吸氣完全放鬆 5 秒（必須感覺到肌肉 100% 放掉才算完成一次）。",
              "【模式 B｜快縮爆發 8 次】：在 1 秒內快速且乾淨地收縮上提會陰（坐骨海綿體肌／球海綿體肌）→ 立刻徹底放鬆 2 秒。"
            ],
            benefit:
              "慢縮訓練提升靜脈閉鎖能力（維持勃起持久與硬度）；快縮訓練直接強化陰莖海綿體壓迫與充血爆發力及射精閥門控制。",
            videos: makeVideos(
              "凱格爾 盆底肌",
              "凱格爾運動 男性 盆底肌",
              "male kegel fast twitch slow twitch pelvic floor",
              "搜尋「金剛熊說康復 凱格爾」",
              [
                {
                  id: "YCNOLKrWNqU",
                  label: "金剛熊：凱格爾雙向彈性",
                  author: "David Miao | 金剛熊說康復",
                  title: "天天提肛越練越鬆？盲目練凱格爾，小心漏尿又下垂！"
                },
                {
                  id: "vRquyq3WmNQ",
                  label: "醫學示範：男性凱格爾教學",
                  author: "Singapore General Hospital",
                  title: "Pelvic Floor Exercises For Men"
                }
              ]
            )
          }
        ]
      },
      weeklyRoutine: {
        title: "每週 3 次專項｜10 分鐘髖骨盆彈性與血流整合（週二、週四、週六）",
        duration: "10 分鐘",
        frequency: "每週 3 次（接在週二拉日後、週四上肢日後、週六拳擊 HIIT 後）",
        drills: [
          {
            id: "sh-bridge-clock",
            name: "1. 呼吸聯動骨盆時鐘 ＋ 慢速翹臀圈臀橋",
            duration: "4 分鐘",
            tools: "翹臀圈 ＋ 瑜珈墊",
            steps: [
              "仰躺屈膝先做 8 次「骨盆時鐘」（吸氣微傾尾骨向地＝6點鐘、吐氣微捲尾骨向上＝12點鐘，純動骨盆不動胸口）。",
              "套上翹臀圈於膝上，做 2 組 × 12 次慢速臀橋：吐氣時先微提盆底肌再抬起臀部，頂峰保持自然呼吸停 3 秒，吸氣緩慢一節一節放回墊面並於底部完全鬆開盆底肌 2 秒。"
            ],
            benefit:
              "喚醒因久坐休眠的臀大肌與骨盆底聯動，促進髂內動脈向骨盆腔與海綿體的血液灌流。",
            videos: makeVideos(
              "骨盆 臀橋 呼吸",
              "骨盆前傾 臀橋 呼吸",
              "pelvic clock glute bridge pelvic floor",
              "搜尋「金剛熊說康復 骨盆前傾」",
              [
                {
                  id: "PFgNFer6jms",
                  label: "動作示範：骨盆時鐘聯動",
                  author: "Rebekah JoAnn Guerra",
                  title: "The pelvic clock exercise targets the abdominal and pelvic floor muscles"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "金剛熊：臀部發力整合",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          },
          {
            id: "sh-frog",
            name: "2. 青蛙式開髖微晃 ＋ 深層腹式呼吸",
            duration: "3 分鐘",
            tools: "瑜珈墊（膝蓋下可對折墊厚）",
            steps: [
              "四足跪姿將雙膝盡可能舒適往兩側打開，小腿平行、腳踝內側貼地（如不適可墊枕頭），前臂支撐地面。",
              "吸氣時臀部緩慢往後輕推 3–5 公分（感受大腿內側與骨盆底深層拉開）；吐氣時身體微往前回到中立位，重複 10–12 次。"
            ],
            benefit:
              "內收肌群直接連通骨盆底肌群！放鬆緊繃大腿內側能瞬間釋放骨盆底壓力，顯著改善骨盆血液回流與靈活度。",
            videos: makeVideos(
              "開髖 骨盆 內收肌",
              "青蛙式 開髖 骨盆底肌",
              "frog stretch rocking pelvic floor mobility",
              "搜尋「金剛熊說康復 骨盆前傾」",
              [
                {
                  id: "t9jyodoAmq4",
                  label: "動作示範：青蛙式開髖微晃",
                  author: "Resilient Strength and Conditioning",
                  title: "Hip Mobility - Frog Stretch w/ Rocking"
                },
                {
                  id: "16RklZAgGmc",
                  label: "金剛熊：骨盆前傾調整",
                  author: "David Miao | 金剛熊說康復",
                  title: "有骨盆前傾的朋友，可以試一下這個動作"
                }
              ]
            )
          },
          {
            id: "sh-hipflexor",
            name: "3. 半跪姿髖屈肌伸展（配骨盆後傾與慢吐氣）",
            duration: "3 分鐘",
            tools: "瑜珈墊 ＋ 普通椅子（手扶保持平衡）",
            steps: [
              "單膝跪於瑜珈墊呈 90-90 弓箭步，重點不在身體往前猛壓，而是先用力夾緊跪地側的屁股做出「骨盆後傾捲尾骨」動作。",
              "立刻感受到跪地側大腿根前側深層被拉開後，停留該處做 5 次慢吸（4秒）慢吐（6秒），每吐氣一次屁股再多微收一點，每側 2 輪。"
            ],
            benefit:
              "解除長期久坐造成的髂腰肌緊繃與骨盆前傾（骨盆前傾會直接把腹壓往前下方推壓盆底與前列腺區域），恢復骨盆正中位。",
            videos: makeVideos(
              "髖屈肌 骨盆前傾",
              "髂腰肌 骨盆前傾 伸展",
              "couch stretch pelvic tilt hip flexor breathing",
              "搜尋「金剛熊說康復 骨盆前傾」",
              [
                {
                  id: "SDsjnuCf90U",
                  label: "動作示範：骨盆後傾伸展",
                  author: "Pursuit Physical Therapy",
                  title: "Hip flexor stretching with post pelvic tilt"
                },
                {
                  id: "16RklZAgGmc",
                  label: "金剛熊：改善骨盆前傾",
                  author: "David Miao | 金剛熊說康復",
                  title: "有骨盆前傾的朋友，可以試一下這個動作"
                }
              ]
            )
          }
        ]
      },
      cardioRoutine: {
        title: "週末極化心肺搭配（週六 15 分鐘拳擊 HIIT ＋ 週日 20–25 分鐘 Zone 2 快走）",
        detail:
          "【週六白天】15 分鐘無跑跳爆發力拳擊 HIIT 拉高最大攝氧量（VO2max）與全身微循環；【週日】20–25 分鐘 Zone 2 快走（心率 120–135 bpm、能完整講話但微喘）。醫學實證：高強度間歇搭配中強度 Zone 2 的極化心肺配置，能最大化血管內皮一氧化氮（NO）生成與副交感恢復，這正是維持高品質充血勃起的根本生理機制。"
      },
      medicalNote:
        "⚠️ 醫療安全提醒：骨盆底與核心訓練能顯著提升血管彈性、骨盆血流、神經耐受度與勃起控制；但若伴隨持續超過 4 週的勃起困難、晨勃明顯消失、會陰深層刺痛或排尿異常，請務必就診泌尿科排除器質性血管、神經或荷爾蒙因素。"
    },

    myofascialGuide: [
      {
        tool: "雙按摩球（花生球）",
        targets: [
          {
            area: "胸椎段 T4–T10（肩胛骨之間）",
            when: "週一推日、週二拉日、週四上肢日熱身 ＋ 週六拳擊後放鬆",
            how: "仰躺將雙球置於脊椎棘突兩側，雙手抱胸或抱頭，吸氣張開肋骨、吐氣後仰伸展 2–3 秒，每移動一節做 3–4 次，絕不壓腰椎骨頭。"
          }
        ]
      },
      {
        tool: "單按摩球",
        targets: [
          {
            area: "足底三點筋膜（大腳趾球、小腳趾球、腳跟）",
            when: "週三腿日 A、週五腿日 B 深蹲硬舉前 ＋ 週六拳擊前喚醒",
            how: "站姿單腳輕踩按摩球從腳趾球滾到腳跟內外側各 45 秒，痛點停留深呼吸 2 次，喚醒足弓本體感覺。"
          },
          {
            area: "鎖骨下外側（胸小肌）＋ 肩後小圓肌",
            when: "週一推日、週四上肢日熱身 ＋ 週六拳擊後釋放",
            how: "靠牆將單球頂在鎖骨下方靠肩前窩處，輕微畫圓並慢吐氣各側 45 秒，瞬間改善圓肩內扣。"
          },
          {
            area: "臀中肌與梨狀肌（臀部外上側）",
            when: "週三／週五腿日熱身 ＋ 週六拳擊後全身釋放",
            how: "坐姿翹起一腳成 4 字型，單球放在同側臀部外上緣痛點處停留並深吸慢吐 4 次。"
          }
        ]
      },
      {
        tool: "按摩滾筒（Foam Roller）",
        targets: [
          {
            area: "闊背肌（腋下後側緣）",
            when: "週一／週二上肢熱身 ＋ 週六拳擊後放鬆",
            how: "側躺手臂舉高過頭、大拇指朝天花板，滾筒放腋下靠背側緣緩慢前後翻滾各 45 秒，配合長吐氣。"
          },
          {
            area: "股四頭肌 ＋ 大腿內收肌",
            when: "週三／週五腿日熱身 ＋ 週六拳擊後排酸",
            how: "俯臥或側斜躺，每次滾動長度約 15 公分慢慢來回，切勿憋氣快速狂滾（滾太快筋膜來不及放鬆）。"
          }
        ]
      }
    ],

    agentGuide: {
      intro:
        "我已經直接幫您在工作區資料夾內建置好了專屬的「Antigravity 個人健身與康復教練 Agent」設定！以後只要用 Antigravity 打開這個資料夾，它就會自動載入您的器材清單、David Miao 康復核心原則與 5 日課表。",
      createdFiles: [
        {
          path: "GEMINI.md",
          role: "永久工作區教練規則（Always-on）",
          desc: "每次開啟這個專案都會自動生效！定義教練人格、您的 11 項器材規格、19:00 作息與「品質閘門優先於重量」的絕對原則。"
        },
        {
          path: ".agents/skills/fitness-coach/SKILL.md",
          role: "健身教練專屬技能包（Skill）",
          desc: "教導 Agent 如何幫您記錄訓練、判斷何時該加重量、排查肩腰膝痛代償、應對臨時加班改課表，甚至自動幫您更新網站資料。"
        },
        {
          path: "logs/training-log-template.md",
          role: "訓練日誌標準範本",
          desc: "Agent 幫您將每天回報的重量與感受記錄在 logs/workout-history.md，形成長期追蹤檔案。"
        }
      ],
      starterPrompts: [
        {
          label: "記錄今日訓練並讓 Agent 算下次重量",
          prompt:
            "我今天練完 Day 1 推日：30° 上斜啞鈴臥推用單手 16kg 做了 12, 11, 10, 10 下，第 4 組 RIR 約 1，呼吸都有守住沒聳肩；伏地挺身握把做了 14, 13, 12 下。請幫我記錄到訓練日誌，並告訴我下次該不該加重？"
        },
        {
          label: "動作卡關／關節不適排查（David Miao 視角）",
          prompt:
            "我今天做平板啞鈴臥推時，右肩前側有點微緊，而且做到第 9 下覺得肋骨一直想往上頂。請用 David Miao 的邏輯幫我分析原因，並告訴我現場怎麼調整？"
        },
        {
          label: "臨時加班調整今晚課表",
          prompt:
            "今天臨時加班，20:15 才到家而且超餓！今天原本是週三腿日 A，請幫我動態調整今晚的吃飯時間、熱身與訓練取捨，讓我 23:30 前能順利睡覺。"
        },
        {
          label: "詢問性功能與盆底肌進展",
          prompt:
            "我連續做了兩週睡前 5 分鐘 90-90 呼吸與凱格爾，目前覺得吐氣時很難區分有沒有不小心夾到屁股，請教我怎麼做體感校正與進階？"
        },
        {
          label: "直接讓 Agent 修改網頁課表或新增器材",
          prompt:
            "請幫我把 Day 1 推日的 30° 上斜啞鈴臥推起始提示改成單手 18kg，並更新到網站的 data.js 中。"
        },
        {
          label: "每週回顧與減量週判斷",
          prompt:
            "請讀取我的 logs/workout-history.md，幫我總結這一週的訓練量、RIR 趨勢，以及我什麼時候該進入 Deload 減量週。"
        }
      ],
      slashCommands: [
        {
          cmd: "/schedule",
          desc: "在 Antigravity 中設定每週固定提醒（例如每週日晚間 21:00 自動幫您檢視一週訓練日誌與安排下週目標重量）。"
        },
        {
          cmd: "/learn",
          desc: "當您發現某個器材握距、某個椅背角度最適合自己時，用 /learn 讓 Agent 把您的個人偏好永久記下來。"
        },
        {
          cmd: "/plan",
          desc: "想對課表做大改版（例如未來新買了引體向上單槓要重新排 5 天課表）時，先用 /plan 讓系統替您完整規劃再執行修改。"
        }
      ]
    }
  };
})();
