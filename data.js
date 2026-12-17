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
          jsDay: 1,
          dayId: "day-1",
          code: "PUSH",
          label: "Day 1｜推日（上胸、中下胸、肩、三頭）",
          duration: "約 75 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週二",
          jsDay: 2,
          dayId: "day-2",
          code: "PULL",
          label: "Day 2｜拉日（背闊、中上背、面拉、二頭）",
          duration: "約 72 分鐘",
          extra: "練後接 10 分鐘髖骨盆活化"
        },
        {
          day: "週三",
          jsDay: 3,
          dayId: "day-3",
          code: "LEGS",
          label: "Day 3｜腿日 A（股四頭、分腿蹲、RDL、臀推、小腿）",
          duration: "約 78 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週四",
          jsDay: 4,
          dayId: "day-4",
          code: "UPPER",
          label: "Day 4｜上肢綜合日（零接桿純啞鈴＋75°手臂超級組）",
          duration: "約 68 分鐘",
          extra: "練後接 10 分鐘髖骨盆活化"
        },
        {
          day: "週五",
          jsDay: 5,
          dayId: "day-5",
          code: "LOWER",
          label: "Day 5｜腿日 B（後側鏈、雙深蹲/分腿蹲、小腿、3D核心）",
          duration: "約 78 分鐘",
          extra: "睡前 5 分鐘：盆底肌彈性呼吸"
        },
        {
          day: "週六",
          jsDay: 6,
          dayId: "day-6",
          code: "BOXING",
          label: "Day 6｜爆發力高強度間歇拳擊（Boxing HIIT）",
          duration: "35–40 分鐘",
          extra: "拳擊 15m ＋ 髖骨盆 10m ＋ 滾筒釋放 10m"
        },
        {
          day: "週日",
          jsDay: 0,
          dayId: null,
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
          "上肢主項臥推、划船、肩推、平板仰臥拉舉主力負重（週四全程免接桿直接出擊）",
          "下肢可雙手持啞鈴直做前蹲與 RDL（同樣最高 50kg）；僅在槓鈴臀推或突破握力極限時接桿成槓鈴"
        ],
        tip: "槓鈴模式下注意接桿鎖扣安全；常態維持 1.5–2.5 秒有煞車離心即可，只有當下肢已逼近 50kg 上限太輕封頂時，才把「45kg 彈力帶複合阻力」或「3–4 秒慢離心＋底部暫停」當作破限工具拿出來用。"
      },
      {
        id: "eq-db6",
        name: "6kg 可調式啞鈴 × 2",
        spec: "輕重量微調主力（2–6kg 級距）",
        roles: [
          "嚴格啞鈴側平舉、45° 胸靠啞鈴三頭後踢、胸靠後束飛鳥、高平板啞鈴抗旋轉拖拉",
          "動作技術修正、肩袖暖身與疲勞時降重遞減（Drop Set）"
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
        name: "45kg 彈力帶（100% 免門框用法）",
        spec: "免錨點張力補充與複合破限神器",
        roles: [
          "完全無需門框！坐姿繞腳底執行「坐姿彈力帶面拉」、訓前肩袖外旋與胸前拉開（Band Pull-Apart）",
          "繞過上背疊加在水平握把伏地挺身，或腳踩疊加在 RDL 上突破 50kg 負荷天花板"
        ],
        tip: "家裡無需任何門框支點即可完整發揮！坐姿面拉時務必將帶子穩穩套在足弓中段（勿滑脫彈臉），每次使用前檢查橡膠有無白化裂痕。"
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
              id: "J087EbCaAws",
              label: "🐻 金剛熊：呼吸訓練與盆底肌",
              author: "David Miao | 金剛熊說康復",
              title: "呼吸訓練與盆底肌"
            },
            {
              id: "bNDy6eCz_Sg",
              label: "🐻 金剛熊：推胸與呼吸應用",
              author: "David Miao | 金剛熊說康復",
              title: "坐姿推胸之前，呼吸的應用相當重要"
            },
            {
              id: "3J1UW-DU0u4",
              label: "🐻 金剛熊：足底與核心收緊",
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
              label: "🐻 金剛熊：拒絕死夾肩胛骨",
              author: "David Miao | 金剛熊說康復",
              title: "臥推越重肩膀越痛？死夾肩胛骨反而毀了你的肩關節！"
            },
            {
              id: "L2EZn2Ps_R8",
              label: "🐻 金剛熊：前鋸肌肩胛滑動",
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
              id: "kmMa07SWcto",
              label: "🐻 金剛熊：精準練大上胸",
              author: "David Miao | 金剛熊說康復",
              title: "想精準練大上胸？這樣做啞鈴臥推才有效！"
            },
            {
              id: "HeovYNoZDRg",
              label: "🏆 科學實證：長肌長度側平舉",
              author: "Jeff Nippard",
              title: "A Better Way To Do Lateral Raises"
            },
            {
              id: "xGMqmmn5Z7Q",
              label: "🏆 科學實證：最佳上斜角度",
              author: "Jeff Nippard",
              title: "I Found The Best Incline For The Upper Chest"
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
              label: "🐻 金剛熊：深蹲硬拉與盆底肌",
              author: "David Miao | 金剛熊說康復",
              title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
            },
            {
              id: "cbHpVn_rAow",
              label: "🐻 金剛熊：改善肋骨外翻",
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
              time: "19:15–20:30",
              phase: "主訓練（約 68–78 分鐘）",
              title: "6–8 分鐘 RAMP 呼吸開機 ＋ 55 分鐘高質重訓 ＋ 4–5 分鐘降壓收操",
              detail:
                "品質與效率並重！前 6–8 分鐘先做 2 分鐘精準激痛點微解鎖＋動態關節啟動＋第 1 主項 2 組遞增暖身；主訓練保持腹內壓與 1.5–2.5 秒有煞車下放、帶著爆發意圖推拉至 RIR 1–2；最後 4–5 分鐘拉伸目標肌群＋長吐氣降心率（週二、四直接銜接 10 分鐘髖骨盆專項）。"
            },
            {
              time: "20:35–20:55",
              phase: "衛浴修復",
              title: "溫熱水淋浴（約 38–40°C）＋ 順手溫水輕洗睫毛根",
              detail:
                "先沖肩頸與下背舒緩肌張力；洗臉時順手用溫水輕拭眼瞼與睫毛根部 10 秒保持瞼板腺口暢通；洗完澡散熱過程正好啟動副交感神經。"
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
              time: "22:45–22:55",
              phase: "獨立儀式①｜每日必做 5 分鐘",
              title: "90-90 呼吸 ＋ 盆底肌彈性訓練（性功能專項）",
              detail:
                "在瑜珈墊與普通椅子上獨立完成 5 分鐘慢吸慢吐＋雙模式凱格爾，強化性功能並先幫自律神經降頻。"
            },
            {
              time: "22:58–23:10",
              phase: "獨立儀式②｜躺床護眼（6–12 分鐘）",
              title: "700 度高近視零壓眼球護眼放鬆（獨立施作）",
              detail:
                "上床仰躺留柔和微光（禁關燈滑手機），獨立完成眼眶硬骨五點＋枕下肌放鬆 → 中空覆眼隔光或 40–42°C 中空 USB 恆溫眼罩 → Korb 完整眨眼操，直接關燈仰睡。"
            },
            {
              time: "23:15–07:00",
              phase: "深度修復睡眠（7.5–8 小時）",
              title: "肌肥大合成、眼表修復與荷爾蒙黃金期",
              detail:
                "仰睡優先、避開高枕頸前屈與冷氣直吹臉；研究顯示睡滿 7.5 小時以上者，睪固酮分泌、胰島素敏感度、眼部修復與隔日訓練表現顯著優於睡不到 6 小時者。"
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
              time: "22:00–23:25",
              phase: "放鬆 ＋ 兩項獨立睡前儀式",
              title: "22:55 完成 5 分鐘盆底肌呼吸 → 上床獨立施作護眼（可切極簡保底版）",
              detail:
                "若加班極累，睡前護眼直接切換「極簡保底版」（被動遮光/熱敷＋5 次完整眨眼）即可，絕不硬撐熬夜；週二/六的 10 分鐘髖骨盆專項可移至淋浴前或週四補做。"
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
              title: "獨立完成 5 分鐘 90-90 盆底肌呼吸 ＋ 躺床護眼放鬆 → 23:15 早睡蓄能",
              detail:
                "守住 7.5–8 小時睡眠與零壓仰睡姿勢，讓雙眼與中樞神經在最高恢復狀態下啟動週一至週五的 5 天連練。"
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
        title: "Day 1｜推日（上胸、中下胸、前中三角、三頭）",
        subtitle: "胸廓解鎖 × 開放鏈＋閉鎖鏈全胸覆蓋 × 免門框三頭長頭＋頂峰雙殺",
        recommendedDay: "週一 19:15–20:30",
        estimatedMinutes: 75,
        focusMuscles: ["上胸與胸大肌整體", "前鋸肌動態穩定", "前/中三角肌", "肱三頭肌（長頭＋外側頭）"],
        prepRoutine: [
          {
            stepTag: "Step 1｜微解鎖",
            name: "花生球胸椎鬆動 ＋ 單球胸小肌微釋放",
            duration: "2 分鐘",
            tools: "雙按摩球 ＋ 單按摩球",
            detail:
              "快準不拖戲！花生球置於胸椎中段，雙手抱胸做 5 次吸氣開胸、吐氣微後仰（40 秒）；單按摩球靠牆輕壓鎖骨下外側胸小肌各側 35 秒，釋放久坐圓肩張力即可，絕不過久滾壓降低神經張力。",
            videos: makeVideos(
              "胸椎 胸小肌 放鬆",
              "胸小肌 雙按摩球 圓肩",
              "thoracic extension peanut ball pectoralis minor release",
              "搜尋「金剛熊說康復 胸椎 胸小肌」",
              [
                {
                  id: "SQg0-cjg3Ag",
                  label: "🐻 金剛熊：胸椎鬆動改善駝背",
                  author: "David Miao | 金剛熊說康復",
                  title: "胸椎訓練教學-改善駝背問題"
                },
                {
                  id: "L5A1zF2tz2E",
                  label: "🐻 金剛熊：10秒鬆解胸小肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "10秒送解胸小肌，肩膀立馬輕鬆！"
                },
                {
                  id: "5wv670fHuG4",
                  label: "🏆 胸椎活動度旗艦示範",
                  author: "Squat University",
                  title: "The Ultimate Thoracic Mobility Routine (Get Rid of Stiffness Fast!)"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜呼吸與肩胛啟動",
            name: "站姿 360° 肋骨定位 ＋ 彈力帶肩袖外旋與前鋸肌激活",
            duration: "2.5 分鐘",
            tools: "45kg 彈力帶（免門框手持）",
            detail:
              "免躺地省時！先做 3 次站姿 360° 深吸慢吐把下肋骨對齊骨盆（45 秒）；接著雙手抓彈力帶做 15 下手肘夾身肩外旋＋10 下前鋸肌前推（肩胛往前滑出包住肋骨），讓肩袖與前鋸肌瞬間上線。",
            videos: makeVideos(
              "肩胛骨 前鋸肌 呼吸",
              "前鋸肌 肩胛穩定",
              "rotator cuff warmup band external rotation",
              "搜尋「金剛熊說康復 前鋸肌 肋骨外翻」",
              [
                {
                  id: "L2EZn2Ps_R8",
                  label: "🐻 金剛熊：前鋸肌功能解析",
                  author: "David Miao | 金剛熊說康復",
                  title: "前鋸肌的主要功能，你知道是什麼嗎？"
                },
                {
                  id: "cbHpVn_rAow",
                  label: "🐻 金剛熊：肋骨對位修正",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正改善肋骨外翻的方法"
                },
                {
                  id: "-NA8lUy5_Qc",
                  label: "🏆 肩袖強化旗艦教學",
                  author: "Jeremy Ethier",
                  title: "The Best Rotator Cuff Strengthening Routine (BULLETPROOF YOUR SHOULDERS)"
                }
              ]
            )
          },
          {
            stepTag: "Step 3｜主項遞增暖身",
            name: "30° 上斜啞鈴臥推 2 組遞增升溫（Ramp-up Sets）",
            duration: "2.5 分鐘",
            tools: "25kg 可調式啞鈴 × 2 ＋ 30° 健身椅",
            detail:
              "神經徵召與護肩效率最高的一步！直接拿今天第 1 主項執行：第 1 組用 50% 工作重量做 8 下（校對手肘 45° 箭頭軌跡與吸氣沉肋）→ 休 45 秒 → 第 2 組用 75% 重量做 4 下（帶爆發意圖喚醒快肌）→ 休 60 秒滿血開正式組。",
            videos: makeVideos(
              "臥推 呼吸 上胸",
              "上斜啞鈴臥推 暖身",
              "Jeff Nippard incline dumbbell press",
              "進入第 1 主項前先確認上胸軌跡",
              [
                {
                  id: "kmMa07SWcto",
                  label: "🐻 金剛熊：精準練大上胸",
                  author: "David Miao | 金剛熊說康復",
                  title: "想精準練大上胸？這樣做啞鈴臥推才有效！"
                },
                {
                  id: "xGMqmmn5Z7Q",
                  label: "🏆 科學實證：最佳上斜角度",
                  author: "Jeff Nippard",
                  title: "I Found The Best Incline For The Upper Chest"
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
                  label: "🐻 金剛熊：精準練大上胸",
                  author: "David Miao | 金剛熊說康復",
                  title: "想精準練大上胸？這樣做啞鈴臥推才有效！"
                },
                {
                  id: "xGMqmmn5Z7Q",
                  label: "🏆 科學實證：最佳上斜角度",
                  author: "Jeff Nippard",
                  title: "I Found The Best Incline For The Upper Chest"
                }
              ]
            )
          },
          {
            id: "d1-deficit-pushup",
            name: "水平握把深層伏地挺身（可加彈力帶繞背）",
            enName: "Horizontal Deficit Push-Up on Handles",
            equipment: "伏地挺身握把 ＋ 瑜珈墊（進階加 45kg 彈力帶繞背）",
            targetMuscles: ["中下胸大肌深拉伸", "前鋸肌（強化週六拳擊出拳）", "核心抗伸展"],
            sets: 3,
            reps: "10–15",
            rir: "1",
            restSeconds: 105,
            tempo: "2-1-X-0",
            whyHighROI:
              "閉鎖鏈動作讓肩胛骨自由完成完整的前引與回縮（完美契合 David Miao 的護肩節律並強化週六拳擊出拳傳導），握把增加 6–8 公分底部深拉伸且手腕零壓力；維持水平角度專攻中下胸，避免腳踩高下斜反而燒乾前三角。",
            davidMiaoBreathing:
              "準備姿勢先吐氣把下肋骨收進腹腔、骨盆微後傾（不塌腰）；吸氣並有煞車下放 1.5–2.5 秒、底部不彈跳，感受橫膈膜打開與肩胛向內平順滑動；帶著爆發意圖推起並配合均勻吐氣，在頂峰順勢讓前鋸肌把身體多推高 2 公分，撐飽上背。",
            setupAndExecution: [
              "兩個伏地挺身握把略寬於肩，握把微內八約 15°（順應腕肘自然角度）。",
              "雙腳併攏或與肩同寬踩穩地面（維持水平身體角度，不踩高下斜），臀部與核心同時維持張力，使耳垂、肩峰、大轉子、外踝呈一直線。",
              "下放時身體略微前傾，讓胸口落到兩握把連線的更下方（深度拉伸中下胸與前側筋膜），停頓 0.5–1 秒不彈跳。",
              "推起至手臂伸直後，不聳肩地將肩胛骨微向前推開（Protraction），徹底啟動前鋸肌。"
            ],
            commonMistakes: [
              "錯誤：腰部下塌（骨盆前傾）或頭先掉下去代償行程 → 修正：雙眼看地面前 30 公分，保持後腦勺與上背平齊。",
              "錯誤：只做上半程，沒善用握把深度 → 修正：下放有煞車控制（想修軌跡時才短暫啟用 3–4 秒慢離心工具），讓胸口平穩低於握把高度且底部不彈跳。"
            ],
            loadAdjustment:
              "若自重做滿 3×15（RIR 1）仍輕鬆，將 45kg 彈力帶雙手握住繞過上背做「負重彈力帶水平握把伏地挺身」，或搭配底部停頓 1.5 秒／3–4 秒慢離心／1.5 次數法破限（不建議改下斜踩椅以免前三角過勞）；若第 3 組掉到 8 下以下且塌腰，先改回徒手保持核心不漏氣。",
            videos: makeVideos(
              "伏地挺身 肩胛",
              "伏地挺身 核心 肩痛",
              "perfect push up form calisthenicmovement",
              "搜尋「金剛熊說康復 俯臥撐」與「前鋸肌」",
              [
                {
                  id: "IU33-3iecDc",
                  label: "🐻 金剛熊：俯臥撐護肘解析",
                  author: "David Miao | 金剛熊說康復",
                  title: "每次做完俯臥撐，肘關節都很不舒服？原因就在這！"
                },
                {
                  id: "IODxDxX7oi4",
                  label: "🏆 全球最高觀看：完美伏地挺身",
                  author: "Calisthenicmovement",
                  title: "The Perfect Push Up | Do it right!"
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
                  id: "QvWnnrKNBoU",
                  label: "🐻 金剛熊：啞鈴握法與肩部",
                  author: "David Miao | 金剛熊說康復",
                  title: "啞鈴握錯了！肩部訓練效果全白費？"
                },
                {
                  id: "qEwKCR5JCog",
                  label: "🏆 全球最高觀看：啞鈴肩推示範",
                  author: "ScottHermanFitness",
                  title: "How To: Dumbbell Shoulder Press"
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
                  id: "3jFWllx19P0",
                  label: "🐻 金剛熊：手腕對位細節",
                  author: "David Miao | 金剛熊說康復",
                  title: "側平舉沒感覺？因為你的手腕在“打架”！"
                },
                {
                  id: "Qu_lVrPKJcA",
                  label: "🐻 金剛熊：別再聳肩做側平舉",
                  author: "David Miao | 金剛熊說康復",
                  title: "別在聳肩了！側平舉這樣做才對！"
                },
                {
                  id: "HeovYNoZDRg",
                  label: "🏆 全球最高觀看：科學側平舉",
                  author: "Jeff Nippard",
                  title: "A Better Way To Do Lateral Raises"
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
                  id: "Gmp3VgWgQkI",
                  label: "🐻 金剛熊：長頭訓練黃金法則",
                  author: "David Miao | 金剛熊說康復",
                  title: "頸後臂屈伸，雙手不如單手！揭秘長頭訓練的黃金法則"
                },
                {
                  id: "-Vyt2QdsR7E",
                  label: "🏆 全球高觀看：過頭三頭屈伸",
                  author: "ScottHermanFitness",
                  title: "How To: Standing Overhead Dumbbell Tricep Extension"
                }
              ]
            )
          },
          {
            id: "d1-chest-kickback",
            name: "45° 胸靠上斜凳啞鈴三頭後踢（免門框頂峰收尾）",
            enName: "45° Chest-Supported Dumbbell Triceps Kickback",
            equipment: "6kg 可調式啞鈴 × 2 ＋ 健身椅（調至 45°）",
            targetMuscles: ["肱三頭肌外側頭與內側頭", "長頭頂峰完全縮短張力"],
            sets: 3,
            reps: "15–20",
            rir: "0–1",
            restSeconds: 60,
            tempo: "2-0-X-1",
            whyHighROI:
              "完全免門框的最佳三頭收尾神招！完美取代門框彈力帶下壓的「頂峰完全伸直最大張力」阻力曲線，與前一個過頭屈伸（底部拉伸最大）形成 100% 互補；胸靠 45° 斜凳徹底鎖死下背零甩腰，也徹底避開椅子三頭撐體的肩前囊夾擠風險。",
            davidMiaoBreathing:
              "俯趴於 45° 斜凳上，胸口輕貼椅墊、下肋骨自然收穩不拱腰、雙肩遠離耳朵；吐氣時帶著果斷意圖將前臂往後方伸直並於頂點鎖停 1 秒榨乾三頭外側頭，吸氣有煞車控制 1.5–2.5 秒下放回 90°，大臂全程平齊軀幹不掉肘、不聳肩。",
            setupAndExecution: [
              "健身椅調至 45°，雙腳踩穩後方地面，俯趴讓胸骨平貼椅背上緣、頸椎保持自然延長不仰頭。",
              "雙手各持輕重量 6kg 可調式啞鈴（建議 3–5kg 起手），先將大臂抬至與軀幹平行並輕夾於身體兩側（不刻意硬抬高過背線以免聳肩）。",
              "吐氣果斷伸直手肘將啞鈴往後方踢出至手臂完全打直，頂峰停滿 1 秒感受三頭肌強烈收縮泵感。",
              "吸氣有煞車控制 1.5–2.5 秒彎曲手肘放回約 90°（切忌往前甩過頭變成靠慣性擺盪）。"
            ],
            commonMistakes: [
              "錯誤：重量拿太重導致大臂跟著上下甩動或聳肩 → 修正：降到 3–4kg，把大臂像釘子一樣釘在身側平行線，只動肘關節。",
              "錯誤：頂點沒停頓急著放下來 → 修正：此動作精華全在最後 15° 伸直位，務必每下頂峰停滿 1 秒。"
            ],
            loadAdjustment:
              "6kg 可調式啞鈴的完美舞台！請從 3–4kg 起跳，做到 3×20 且每下頂峰停滿 1 秒、零甩臂零聳肩後，才單手微調加 0.5–1kg（最高到 6kg 已經非常炸裂）。",
            videos: makeVideos(
              "三頭肌 臂屈伸",
              "肱三頭肌 肘關節",
              "chest supported dumbbell tricep kickback form",
              "搜尋「金剛熊說康復 肱三頭肌」與「Chest-Supported Triceps Kickback」",
              [
                {
                  id: "lgHTWU2Iseo",
                  label: "🐻 金剛熊：效果炸裂的三頭肌訓練",
                  author: "David Miao | 金剛熊說康復",
                  title: "效果炸裂的肱三頭肌訓練！"
                },
                {
                  id: "rCp0ttMPflc",
                  label: "🏆 專項示範：胸靠上斜三頭後踢",
                  author: "Testosterone Nation",
                  title: "The Chest-Supported Triceps Kickback"
                },
                {
                  id: "6SS6K3lAwZ8",
                  label: "🏆 全球高觀看：啞鈴三頭後踢細節",
                  author: "ScottHermanFitness",
                  title: "How To: Tricep Kickback (Dumbbell)"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "推日降壓收操（4 分鐘）",
          duration: "4 分鐘",
          detail: "趁胸肩與三頭體溫最高時完成靜態伸展，再用靠椅 90-90 慢吐氣把心率與皮質醇切回副交感恢復模式。",
          items: [
            { name: "靠牆轉體胸大肌伸展（免門框）", duration: "各側 30 秒", seconds: 30, cue: "前臂平貼牆面微屈肘，身體輕轉向對側，沉肩配合慢吐氣拉伸胸大肌與胸小肌。" },
            { name: "過頭三頭肌溫和伸展", duration: "各側 30 秒", seconds: 30, cue: "單手舉高屈肘摸上背，另一手輕壓手肘，保持下肋骨微收不挺腰。" },
            { name: "靠椅 90-90 慢吐降壓呼吸", duration: "6 次循環（約 90 秒）", seconds: 90, cue: "鼻吸 4 秒打開側肋、嘴慢吐 6–8 秒放掉胸肩張力，快速把神經拉回副交感模式。" }
          ],
          linkSexualHealth: false
        }
      },

      {
        id: "day-2",
        code: "PULL",
        title: "Day 2｜拉日（背闊、中上背、後三角、二頭）",
        subtitle: "100% 免門框拉背系統 × 仰臥背闊拉舉＋坐姿面拉 × 練後直連 10m 髖骨盆活化",
        recommendedDay: "週二 19:15–20:27",
        estimatedMinutes: 72,
        focusMuscles: ["背闊肌（划船＋仰臥拉舉）", "中下斜方肌與菱形肌", "後三角與肩外旋", "肱二頭肌長短頭"],
        prepRoutine: [
          {
            stepTag: "Step 1｜微解鎖",
            name: "滾筒闊背肌微鬆解 ＋ 花生球胸椎打開",
            duration: "2 分鐘",
            tools: "按摩滾筒 ＋ 雙按摩球",
            detail:
              "側躺滾壓腋下後側闊背肌與大圓肌各側 35 秒（大拇指朝天配合慢吐氣）；接著花生球鬆動胸椎中段 40 秒，打開拉背所需的胸椎微伸展空間。",
            videos: makeVideos(
              "背 呼吸 放鬆",
              "胸椎靈活性 闊背肌",
              "thoracic spine mobility lat release",
              "搜尋「金剛熊說康復 胸椎靈活性」",
              [
                {
                  id: "ubdPUivHVpI",
                  label: "🐻 金剛熊：胸椎靈活性測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                },
                {
                  id: "SQg0-cjg3Ag",
                  label: "🐻 金剛熊：胸椎鬆動改善駝背",
                  author: "David Miao | 金剛熊說康復",
                  title: "胸椎訓練教學-改善駝背問題"
                },
                {
                  id: "5wv670fHuG4",
                  label: "🏆 胸椎活動度旗艦示範",
                  author: "Squat University",
                  title: "The Ultimate Thoracic Mobility Routine (Get Rid of Stiffness Fast!)"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜呼吸與沉肩啟動",
            name: "站姿 360° 呼吸定位 ＋ 彈力帶不聳肩斜下拉開",
            duration: "2.5 分鐘",
            tools: "45kg 彈力帶（免門框手持）",
            detail:
              "站姿 3 次 360° 呼吸把肋骨收回骨盆上方（45 秒）；接著雙手反握彈力帶做 2×12 下微斜向下拉開（Band Pull-Apart），叫醒下斜方肌先把肩膀壓離耳朵，關掉上斜方肌代償。",
            videos: makeVideos(
              "上斜方肌 下斜方肌 肩胛",
              "上斜方肌緊張 呼吸",
              "band pull apart scapular depression",
              "搜尋「金剛熊說康復 上斜方肌緊張」",
              [
                {
                  id: "UrRL081kjOU",
                  label: "🐻 金剛熊：降上斜方肌張力",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正解決上斜方肌緊張的方法"
                },
                {
                  id: "bNDy6eCz_Sg",
                  label: "🐻 金剛熊：訓前呼吸重置",
                  author: "David Miao | 金剛熊說康復",
                  title: "坐姿推胸之前，呼吸的應用相當重要"
                }
              ]
            )
          },
          {
            stepTag: "Step 3｜主項遞增暖身",
            name: "45° 胸靠上斜凳啞鈴划船 2 組遞增升溫",
            duration: "2.5 分鐘",
            tools: "25kg 可調式啞鈴 × 2 ＋ 45° 健身椅",
            detail:
              "直接趴上 45° 斜凳做第 1 主項：50% 工作重量 × 8 下（抓準「手指勾握＋先沉肩再拉手肘」）→ 休 45 秒 → 75% 重量 × 4 下（頂峰微停 1 秒喚醒中背）→ 休 60 秒進正式組。",
            videos: makeVideos(
              "划船 握法 背肌",
              "划船 姿勢 練背",
              "chest supported dumbbell row form",
              "暖身時重點校對沉肩與勾握",
              [
                {
                  id: "9VNvPkF-898",
                  label: "🐻 金剛熊：划船姿勢不對等於白練",
                  author: "David Miao | 金剛熊說康復",
                  title: "划船姿勢不對，練背等於白練！"
                },
                {
                  id: "2ByilQ4NaAs",
                  label: "🏆 動作示範：胸靠啞鈴划船",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Chest-Supported Dumbbell Rows"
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
                  id: "9VNvPkF-898",
                  label: "🐻 金剛熊：划船姿勢不對等於白練",
                  author: "David Miao | 金剛熊說康復",
                  title: "划船姿勢不對，練背等於白練！"
                },
                {
                  id: "2ByilQ4NaAs",
                  label: "🏆 動作示範：胸靠啞鈴划船",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Chest-Supported Dumbbell Rows"
                },
                {
                  id: "qdtTTtro_To",
                  label: "🐻 金剛熊：划船背部發力",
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
                  label: "🐻 金剛熊：單臂划船軌跡",
                  author: "David Miao | 金剛熊說康復",
                  title: "錯誤的單臂啞鈴划船，根本練不大背部肌肉！"
                },
                {
                  id: "pYcpY20QaE8",
                  label: "🏆 全球最高觀看：單臂啞鈴划船",
                  author: "ScottHermanFitness",
                  title: "How To: Dumbbell Bent-Over Row (Single-Arm)"
                }
              ]
            )
          },
          {
            id: "d2-db-pullover",
            name: "平板啞鈴仰臥拉舉（免門框背闊肌軌道版）",
            enName: "Flat Dumbbell Pullover (Lat-Focused Track)",
            equipment: "25kg 可調式啞鈴 × 1（12–16kg 起手）＋ 健身椅（平放）",
            targetMuscles: ["背闊肌過頭深拉伸（完全排除二頭肌參與）", "前鋸肌與肋骨穩定"],
            sets: 3,
            reps: "12–15",
            rir: "1",
            restSeconds: 75,
            tempo: "2-1-X-0",
            whyHighROI:
              "居家免門框取代高點直臂下壓的最強平替！精準補上「肩伸過頭拉伸」軌道且 100% 排除二頭肌疲勞，在背闊肌被拉到最長的瞬間提供極強的拉伸介導肥大（SMH）訊號，與前兩動水平划船零重複。",
            davidMiaoBreathing:
              "這動作最忌下放過頭時肋骨猛然向上頂飛、腰椎懸空反弓！下放前先輕吐氣把下肋骨收進腹腔固定；吸氣並有煞車不拖戲（1.5–2.5 秒）往頭後方緩慢延伸，當感覺下肋骨快被扯離椅背即為你的專屬最低點（微停 0.5 秒不彈跳）；吐氣想著「用兩側腋下往下壓」拉回至額頭～鎖骨正上方即停。",
            setupAndExecution: [
              "縱向平躺於平板健身椅（臀部、上背與後腦勺貼穩椅面），雙腳全腳掌踩實地面建立核心支撐。",
              "雙手呈鑽石掌托住單隻啞鈴的內側圓片，將啞鈴舉至額頭／鎖骨正上方；**關鍵背闊軌道**：鎖定手肘微彎約 15–20° 且**微微內收（不可外展成練胸軌道）**。",
              "先微收下肋骨，吸氣有煞車（1.5–2.5 秒）將啞鈴沿圓弧往頭後方深層延伸，感受到腋下與背闊肌兩側像弓弦被拉開（肋骨剛要頂飛前即停，微停 0.5 秒不彈跳）。",
              "吐氣帶著果斷意圖用背闊肌把大臂往下壓回，拉到**額頭～鎖骨正上方即停**（再往前拉過胸口就會變沒張力且胸肌搶戲）。"
            ],
            commonMistakes: [
              "錯誤：手肘大幅往外張開、拉到肚子上方 → 修正：那會變成練胸軌跡！務必讓手肘微內收指向前方，且只拉到額頭～鎖骨上方保持持續背闊張力。",
              "錯誤：下放太低導致狂拱腰、肩前側不適 → 修正：以「肋骨不頂飛、肩關節舒適」為最低點深度。"
            ],
            loadAdjustment:
              "建議單隻啞鈴 12–16kg 起跳先校對背闊發力與肋骨控制；全部 3×15 都能鎖住下肋骨且在最低點穩停 0.5 秒後，每次加 2kg（最高可推進至 25kg 單隻滿載）。",
            videos: makeVideos(
              "背闊肌 呼吸 練背",
              "仰臥啞鈴拉舉 背闊肌",
              "dumbbell pullover lats form",
              "搜尋「金剛熊說康復 背肌 呼吸」與「Dumbbell Pullover Lats」",
              [
                {
                  id: "L07ZW7jdsTc",
                  label: "🐻 金剛熊：呼吸對了背肌刺激翻倍",
                  author: "David Miao | 金剛熊說康復",
                  title: "呼吸對了，背肌刺激翻倍！"
                },
                {
                  id: "tpLnfSQJ0gg",
                  label: "🏆 全球高觀看：啞鈴仰臥拉舉示範",
                  author: "ScottHermanFitness",
                  title: "How To: Dumbbell Pull-Over"
                },
                {
                  id: "5YStMv6m2g8",
                  label: "🏆 軌跡必看：拉舉練胸 vs 練背差異",
                  author: "Muscle & Strength",
                  title: "Dumbbell Pullover: Chest or Back Exercise?"
                }
              ]
            )
          },
          {
            id: "d2-seated-facepull",
            name: "坐姿彈力帶面拉（免門框肩外旋＋後束救星）",
            enName: "Seated Resistance Band Face Pull",
            equipment: "45kg 彈力帶（坐姿套雙腳足弓中段，完全免門框）＋ 瑜珈墊",
            targetMuscles: ["後三角肌", "棘下肌與小圓肌（肩袖外旋肌）", "中下斜方肌"],
            sets: 3,
            reps: "15–20",
            rir: "1–2",
            restSeconds: 65,
            tempo: "2-0-1-1",
            whyHighROI:
              "無需任何門框的姿勢救星！坐姿將彈力帶繞過雙腳足弓即可隨時執行，精準平衡推日累積的肩內旋緊繃、強化肩袖外旋與後束，對長期用電腦的圓肩體態立竿見影。",
            davidMiaoBreathing:
              "長坐於瑜珈墊上，坐骨扎實坐直（膝蓋可微彎避免膕繩肌太緊導致圓腰），先吐氣把下肋骨收在骨盆正上方；拉向雙耳兩側時順暢吐氣並做 W 字肩外旋，全程保持下巴微收、頸前與上斜方肌放鬆；吸氣有煞車控制回放。",
            setupAndExecution: [
              "坐於瑜珈墊，雙腿向前伸直微屈膝，將 45kg 彈力帶穩固繞在雙腳足弓中段（確保腳掌微勾防止彈力帶滑脫！）。",
              "雙手採中立對握或正手握緊彈力帶兩側，脊柱向上延伸挺直、雙肩主動沉離耳朵。",
              "吐氣將彈力帶往額頭與雙耳兩側拉開，同時順勢將大拇指往後方旋轉（讓手背朝後、呈現雙手展示二頭肌的 W 字外旋姿）。",
              "在頂點停頓 1 秒感受肩膀後側與上背發熱，吸氣有煞車控制 1.5–2.5 秒回到起始位置（不讓帶子扯回圓肩）。"
            ],
            commonMistakes: [
              "錯誤：拉的時候頭往前伸（烏龜頸）或整個人往後躺倒借力 → 修正：後腦勺微後收、軀幹像木樁固定，只用後束與肩外旋拉動。",
              "錯誤：彈力帶沒套穩足弓滑掉 → 修正：穿運動鞋或確保腳趾上勾牢牢卡在足弓凹處。"
            ],
            loadAdjustment:
              "永遠以肩袖外旋清晰感受與不聳肩為優先。透過手握靠近腳尖（更重）或靠近身體（較輕）無級調整阻力；穩做 3×20 且頂峰停滿 1 秒再往前握 5 公分。",
            videos: makeVideos(
              "肩外旋 背部 後束",
              "坐姿彈力帶面拉 肩外旋",
              "seated band face pull external rotation",
              "已置頂您指定的 TeamJoined TV 坐姿彈力帶面拉示範，並附金剛熊肩外旋解析",
              [
                {
                  id: "f5hh1OOoKjg",
                  label: "⭐ 指定示範：坐姿彈力繩臉拉",
                  author: "TeamJoined TV",
                  title: "03 彈力繩臉拉 band face pull"
                },
                {
                  id: "-lvhe5z0vCo",
                  label: "🐻 金剛熊：肩外旋解鎖背部",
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
                  id: "VJtS3fw3IdU",
                  label: "🐻 金剛熊：手腕力量傳導",
                  author: "David Miao | 金剛熊說康復",
                  title: "二頭肌沒感覺？別再甩大重量了，先看看你的手腕！"
                },
                {
                  id: "Mv-KfOHYnGg",
                  label: "🏆 動作示範：牧師板彎舉要點",
                  author: "TylerPath",
                  title: "If you Avoid Doing this on Preacher Curl There is No Point"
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
                  id: "E5nnpIrMU3k",
                  label: "🐻 金剛熊：一隻啞鈴練大二頭",
                  author: "David Miao | 金剛熊說康復",
                  title: "一隻啞鈴，練大肱二頭肌。"
                },
                {
                  id: "DCe8f6vMe9A",
                  label: "🏆 旗艦示範：上斜彎舉正確姿勢",
                  author: "ATHLEAN-X™",
                  title: "Stop Screwing Up Incline Dumbbell Curls (PROPER FORM!)"
                },
                {
                  id: "soxrZlIl35U",
                  label: "🏆 全球高觀看：上斜啞鈴彎舉",
                  author: "ScottHermanFitness",
                  title: "How To: Seated Incline Dumbbell Bicep Curl"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "拉日降壓收操 ＋ 週二 10 分鐘髖骨盆專項（4 + 10 分鐘）",
          duration: "4 分鐘 ＋ 10 分鐘專項",
          detail: "先釋放握力前臂與背闊肌張力，再趁體溫升高直接銜接每週第 1 次「10 分鐘髖骨盆彈性活化」。",
          items: [
            { name: "前臂屈肌與二頭溫和伸展", duration: "各側 25 秒", seconds: 25, cue: "掌心朝前伸直手肘輕拉手指，釋放划船與彎舉累積的握力緊繃。" },
            { name: "寬膝嬰兒式斜前延伸（背闊＋反向凱格爾）", duration: "60 秒", seconds: 60, cue: "雙手往左前／右前各延伸 30 秒拉開背闊肌，吸氣同步放開骨盆底肌。" },
            { name: "週二專項銜接：10 分鐘髖骨盆彈性活化", duration: "10 分鐘", seconds: 600, cue: "直接點擊下方按鈕前往專區，完成骨盆時鐘臀橋＋青蛙式開髖＋半跪髖屈肌。" }
          ],
          linkSexualHealth: true
        }
      },

      {
        id: "day-3",
        code: "LEGS",
        title: "Day 3｜腿日 A（股四頭主導＋分腿蹲＋RDL＋臀推＋小腿）",
        subtitle: "足底三點扎根 × 骨盆歸位快速開機 × 雙邊＋單邊下肢全覆蓋",
        recommendedDay: "週三 19:15–20:33",
        estimatedMinutes: 78,
        focusMuscles: ["股四頭肌", "臀大肌與臀中肌", "膕繩肌與小腿", "核心抗伸展"],
        prepRoutine: [
          {
            stepTag: "Step 1｜微解鎖",
            name: "單按摩球足底三點喚醒 ＋ 滾筒股四頭微釋放",
            duration: "2 分鐘",
            tools: "單按摩球 ＋ 按摩滾筒",
            detail:
              "赤腳或薄襪站姿踩單球快速喚醒足底三點（大腳趾球、小腳趾球、腳跟）各腳 30 秒；滾筒輕滾大腿前側各 30 秒，恢復膝關節滑順度又不拉低神經興奮度。",
            videos: makeVideos(
              "深蹲 足踝 足底",
              "足底 距骨 深蹲晃動",
              "foot tripod drill squat ankle mobility",
              "搜尋「金剛熊說康復 足踝功能訓練」",
              [
                {
                  id: "GN4ZvkKJ55M",
                  label: "🐻 金剛熊：足踝功能高效訓練",
                  author: "David Miao | 金剛熊說康復",
                  title: "如何讓足踝功能訓練的效果更高效？"
                },
                {
                  id: "6DP1OIGy8_w",
                  label: "🏆 Squat Univ：足底三點支撐",
                  author: "Squat University",
                  title: "AMAZING Squat Tip (Tripod Foot)"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜骨盆歸位＋臀中啟動",
            name: "金剛熊深蹲前「骨盆歸位熱身」＋ 翹臀圈徒手深蹲",
            duration: "2.5 分鐘",
            tools: "翹臀圈 ＋ 瑜珈墊",
            detail:
              "先執行金剛熊骨盆歸位熱身（消除骨盆前傾與屁股眨眼），再套上翹臀圈於膝上做 12 次徒手深蹲（每次底部微停 1 秒、膝蓋對齊第 2、3 腳趾），叫醒臀中肌與 360° 腹壓。",
            videos: makeVideos(
              "深蹲 熱身 骨盆",
              "深蹲前必做 骨盆歸位",
              "glute loop squat warmup pelvic tilt",
              "搜尋「金剛熊說康復 深蹲 熱身 骨盆」",
              [
                {
                  id: "nrZmaXvFKfM",
                  label: "🐻 金剛熊：深蹲前骨盆歸位",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲前必做！這個熱身讓你的骨盆瞬間歸位！"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "🐻 金剛熊：臀部發力活化",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          },
          {
            stepTag: "Step 3｜主項遞增暖身",
            name: "高腳杯深蹲 2 組遞增升溫（Ramp-up Sets）",
            duration: "3 分鐘",
            tools: "25kg 可調式啞鈴 × 1",
            detail:
              "直接拿今日第 1 主項升溫：50% 工作重量 × 8 下（抓準足底三點與吸滿腹壓）→ 休 45 秒 → 75% 重量 × 4 下（校準腰椎不眨眼極限深度）→ 休 60 秒滿血開練。",
            videos: makeVideos(
              "深蹲 盆底肌 骨盆",
              "高腳杯深蹲 暖身",
              "goblet squat form",
              "暖身階段先確認膝蓋對齊腳尖與不悶氣",
              [
                {
                  id: "exZXpneZqNI",
                  label: "🐻 金剛熊：深蹲與盆底肌保護",
                  author: "David Miao | 金剛熊說康復",
                  title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
                },
                {
                  id: "lRYBbchqxtI",
                  label: "🏆 全球高觀看：高腳杯深蹲",
                  author: "SquatCouple",
                  title: "HOW TO DO A GOBLET SQUAT"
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
                  id: "exZXpneZqNI",
                  label: "🐻 金剛熊：寬距蹲與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
                },
                {
                  id: "lRYBbchqxtI",
                  label: "🏆 全球高觀看：高腳杯深蹲",
                  author: "SquatCouple",
                  title: "HOW TO DO A GOBLET SQUAT"
                },
                {
                  id: "MeIiIdhvXT4",
                  label: "🏆 經典示範：高腳杯深蹲細節",
                  author: "ScottHermanFitness",
                  title: "How To: Goblet Squat"
                }
              ]
            )
          },
          {
            id: "d3-bss",
            name: "保加利亞分腿蹲",
            enName: "Bulgarian Split Squat",
            equipment: "25kg 可調式啞鈴 × 2（或單隻對側負重）＋ 健身椅／普通椅子",
            targetMuscles: ["前腳股四頭肌", "臀大肌深層拉伸", "骨盆單邊水平穩定"],
            sets: 3,
            reps: "8–12 / 側",
            rir: "1–2",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "居家腿日真正的王牌！單邊動作輕鬆突破雙邊負重天花板（兩手只需拿 12–20kg 就能給腿臀極高張力），同時矯正左右腳肌力不對稱與久坐緊繃的對側髖屈肌。",
            davidMiaoBreathing:
              "先對準前腳足底三點，後腳輕搭在健身椅或穩固椅子上（後腳只負責約 10–15% 平衡，絕不死蹬）。頂端吸氣建立核心腹壓，有煞車不拖戲下蹲 1.5–2.5 秒感受前側臀股深拉伸；底部微停不彈跳，前腳全腳掌帶著爆發意圖推地起身過半後吐氣，全程保持兩側骨盆齊平不歪斜。",
            setupAndExecution: [
              "優先使用軟墊健身椅（或靠牆放置的普通椅子），先坐於椅緣將一腳向前伸直定位，腳跟著地處即為前腳起跑位置。",
              "雙腳左右保持與骨盆同寬的兩條平行軌道（絕不前後排成一條直線走鋼索！）。",
              "軀幹微前傾約 10–15° 與前腳小腿近乎平行（偏股四頭可站略近微直立；偏臀大肌可站略遠微前傾），永遠從較弱側腳先做。",
              "有煞車控制 1.5–2.5 秒順著斜後下方深蹲（想像後膝垂直落向椅腳），微停 0.5 秒不彈跳後由前腳全腳掌發力推回。"
            ],
            commonMistakes: [
              "錯誤：雙腳站成「走鋼索」一直線導致狂搖晃 → 修正：兩腳左右拉開與骨盆同寬。",
              "錯誤：後腳過度施力蹬椅子或挺腰後仰 → 修正：放鬆後腳踝，90% 重量壓在前腳掌，肋骨對齊骨盆。"
            ],
            loadAdjustment:
              "初期可先徒手 1 組＋單手對側拿 8–12kg 確認骨盆穩定；雙邊穩做 3×12（RIR 1–2）後改雙手各拿啞鈴遞增（每次合計 +2kg）。週三＋週五雙練此王牌動作進步最快！",
            videos: makeVideos(
              "臀部不對稱 分腿蹲",
              "保加利亞分腿蹲 正確姿勢",
              "bulgarian split squat proper form",
              "已置頂您指定的保加利亞分腿蹲教學影片，並附金剛熊下肢失衡糾正解析",
              [
                {
                  id: "-TAXvBnVh_4",
                  label: "⭐ 指定教學：保加利亞分腿蹲正確姿勢",
                  author: "身体升级",
                  title: "別再把保加利亞分腿蹲搞砸了（正確姿勢！）"
                },
                {
                  id: "e4DUtW9Cank",
                  label: "🐻 金剛熊：腿部肌肉失衡糾正",
                  author: "David Miao | 金剛熊說康復",
                  title: "腿部肌肉失衡的糾正訓練"
                },
                {
                  id: "RpV2HNsOBro",
                  label: "🐻 金剛熊：改善臀部不對稱",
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
                  id: "tzEtyLbWOTg",
                  label: "🐻 金剛熊：告別硬拉腰酸",
                  author: "David Miao | 金剛熊說康復",
                  title: "直腿硬拉別把腰挺太直！告別彈響髖與站立腰酸！"
                },
                {
                  id: "_oyxCn2iSjU",
                  label: "🏆 全球高觀看：RDL 完美教學",
                  author: "Jeff Nippard",
                  title: "HOW TO DO ROMANIAN DEADLIFTS (RDLs)"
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
                  id: "_KmNZpEXH4M",
                  label: "🐻 金剛熊：調呼吸突破臀推極限",
                  author: "David Miao | 金剛熊說康復",
                  title: "只要調整呼吸就能突破臀推的極限！你敢相信嗎？"
                },
                {
                  id: "-7Wf6kATm5I",
                  label: "🐻 金剛熊：臀推秘笈大公開",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀推秘笈大公开，練臀的人千萬別錯過！"
                },
                {
                  id: "xDmFkJxPzeM",
                  label: "🏆 全球高觀看：完美臀推教學",
                  author: "Jeff Nippard",
                  title: "How To Build Great Glutes with Perfect Hip Thrust Technique (Fix Mistakes!)"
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
                  id: "B6ZE47o-vyA",
                  label: "🐻 金剛熊：男生小腿太細如何練粗",
                  author: "David Miao | 金剛熊說康復",
                  title: "男生小腿太細，如何練粗？這個問題之前也困惑了阿諾德·施瓦辛格很長一段時間"
                },
                {
                  id: "-Nnwk8lcXZE",
                  label: "🐻 金剛熊：小腿與足背屈暴漲 30°",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲下不去腳踝總卡死？練腿前先搞小腿，足背屈暴漲30度！"
                },
                {
                  id: "-qsRtp_PbVM",
                  label: "🏆 全球高觀看：科學練大小腿",
                  author: "Jeff Nippard",
                  title: "How To FORCE YOUR CALVES To Grow With Smarter Training Methods"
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
                  id: "cbHpVn_rAow",
                  label: "🐻 金剛熊：改善肋骨外翻",
                  author: "David Miao | 金剛熊說康復",
                  title: "真正改善肋骨外翻的方法"
                },
                {
                  id: "vgufDyLHcIE",
                  label: "🏆 旗艦示範：死蟲式核心控制",
                  author: "Squat University",
                  title: "STOP Doing DEAD BUG Ab Workout Like This!"
                },
                {
                  id: "VgMMHrwWU3Y",
                  label: "🏆 中文高觀看：復健科核心教學",
                  author: "酸痛保健室",
                  title: "核心訓練必知！橋式、死蟲式、狗鳥式、棒式詳細解說"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "腿日 A 降壓排酸收操（5 分鐘）",
          duration: "5 分鐘",
          detail: "深蹲與分腿蹲後立刻伸展髖屈肌與小腿，再把小腿放上椅子做 90-90 呼吸，同步加速下肢靜脈回流與降低皮質醇。",
          items: [
            { name: "半跪姿髖屈肌伸展（配骨盆微後傾）", duration: "各側 40 秒", seconds: 40, cue: "跪地側先夾臀微捲尾骨，感受大腿根前側深層拉開，配合慢吐氣不挺腰。" },
            { name: "扶牆弓箭步小腿伸展（腓腸＋比目魚）", duration: "各側 30 秒", seconds: 30, cue: "後腳跟踩死地面，直膝伸展 15 秒＋微屈膝 15 秒，徹底放鬆提踵後的阿基里斯腱。" },
            { name: "靠椅 90-90 抬腿降壓呼吸", duration: "6 次循環（約 90 秒）", seconds: 90, cue: "小腿平放椅面高於心臟助下肢排酸，鼻吸 4 秒、嘴慢吐 6–8 秒。" }
          ],
          linkSexualHealth: false
        }
      },

      {
        id: "day-4",
        code: "UPPER",
        title: "Day 4｜上肢綜合日（零接桿純啞鈴順流＋75° 手臂超級組）",
        subtitle: "全免接桿省時 5 分鐘 × 椅背順向 0°→30°→75° × 練後直連 10m 髖骨盆活化",
        recommendedDay: "週四 19:15–20:23",
        estimatedMinutes: 68,
        focusMuscles: ["胸大肌中下束與上束", "整體背部厚度", "後三角肌", "肱肌/肱橈肌＋三頭長頭超級組"],
        prepRoutine: [
          {
            stepTag: "Step 1｜微解鎖",
            name: "花生球胸椎鬆動 ＋ 單球胸小肌／肩後釋放",
            duration: "2 分鐘",
            tools: "雙按摩球 ＋ 單按摩球",
            detail:
              "花生球鬆動胸椎中段 40 秒，再用單球靠牆輕壓肩胛骨外側（小圓肌）或胸小肌各 30 秒，清掉週一推日與週二拉日殘留的肩袖張力。",
            videos: makeVideos(
              "肩後 胸椎 放鬆",
              "胸椎靈活性 肩胛 放鬆",
              "thoracic mobility shoulder release",
              "搜尋「金剛熊說康復 胸椎靈活性」",
              [
                {
                  id: "SQg0-cjg3Ag",
                  label: "🐻 金剛熊：胸椎鬆動改善駝背",
                  author: "David Miao | 金剛熊說康復",
                  title: "胸椎訓練教學-改善駝背問題"
                },
                {
                  id: "ubdPUivHVpI",
                  label: "🐻 金剛熊：胸椎靈活性測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                },
                {
                  id: "5wv670fHuG4",
                  label: "🏆 胸椎活動度旗艦示範",
                  author: "Squat University",
                  title: "The Ultimate Thoracic Mobility Routine (Get Rid of Stiffness Fast!)"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜呼吸與肩外旋啟動",
            name: "站姿 360° 肋骨定位 ＋ 彈力帶胸前拉開",
            duration: "2 分鐘",
            tools: "45kg 彈力帶（免門框手持）",
            detail:
              "3 次站姿 360° 呼吸收好下肋骨，接 15 下輕阻力彈力帶胸前拉開（Band Pull-Apart），同步喚醒胸廓擴張與肩袖外旋穩定。",
            videos: makeVideos(
              "呼吸 胸廓 肩外旋",
              "肩外旋 呼吸訓練",
              "rotator cuff band pull apart warmup",
              "搜尋「金剛熊說康復 肩外旋」",
              [
                {
                  id: "-lvhe5z0vCo",
                  label: "🐻 金剛熊：肩外旋細節啟動",
                  author: "David Miao | 金剛熊說康復",
                  title: "拒絕下背空蕩蕩！掌握肩外旋細節，瞬間解鎖背部聖誕樹"
                },
                {
                  id: "-NA8lUy5_Qc",
                  label: "🏆 肩袖強化旗艦教學",
                  author: "Jeremy Ethier",
                  title: "The Best Rotator Cuff Strengthening Routine (BULLETPROOF YOUR SHOULDERS)"
                }
              ]
            )
          },
          {
            stepTag: "Step 3｜主項遞增暖身",
            name: "0° 平板啞鈴臥推 2 組遞增升溫（免接桿直接開推）",
            duration: "2.5 分鐘",
            tools: "25kg 可調式啞鈴 × 2 ＋ 平板健身椅（0°）",
            detail:
              "健身椅放平 0°，直接做 50% 工作重量 × 8 下（校對不死夾肩胛、45° 箭頭肘角）→ 休 45 秒 → 75% 重量 × 4 下 → 休 60 秒滿血開正式組。",
            videos: makeVideos(
              "臥推 肩痛 呼吸",
              "臥推 死夾肩胛骨",
              "perfect dumbbell bench press form",
              "暖身組先確認手腕中立與足底踩實",
              [
                {
                  id: "tVVdBdFUEjU",
                  label: "🐻 金剛熊：拒絕死夾肩胛骨",
                  author: "David Miao | 金剛熊說康復",
                  title: "臥推越重肩膀越痛？死夾肩胛骨反而毀了你的肩關節！"
                },
                {
                  id: "hWbUlkb5Ms4",
                  label: "🏆 全球最高觀看：完美臥推 5 步驟",
                  author: "Jeff Nippard",
                  title: "How To Bench Press With Perfect Technique (5 Steps)"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d4-flat-press",
            name: "0° 平板啞鈴臥推（椅背 0°｜週四滿血主項）",
            enName: "Flat Dumbbell Bench Press",
            equipment: "25kg 可調式啞鈴 × 2 ＋ 健身椅（0° 平放）",
            targetMuscles: ["胸大肌中束與下緣", "前三角肌", "肱三頭肌"],
            sets: 4,
            reps: "8–10",
            rir: "1–2",
            restSeconds: 135,
            tempo: "2-1-X-0",
            whyHighROI:
              "與週一的 30° 上斜臥推＋水平握把伏地挺身完美分工！週四第一動滿血推 0° 平板啞鈴臥推，免拆裝槓鈴即可發揮雙手最高 50kg 的絕對機械張力，且底部拉伸深度優於槓鈴。",
            davidMiaoBreathing:
              "重申 David Miao 臥推鐵則：腳底三點穩踩地面，吸氣時胸廓向兩側與背部擴張（不要刻意死命夾緊肩胛骨鎖死胸廓！），保持腹壓有煞車不拖戲下放 1.5–2.5 秒、底部不彈跳；帶著爆發意圖推起過最重的中段後均勻吐氣，肋骨保持收納穩定，手腕全程中立不向後折。",
            setupAndExecution: [
              "平躺於 0° 平板健身椅，雙腳微後收且全腳掌踩實地面（勿墊腳尖），建立穩定下肢傳導。",
              "啞鈴採微內轉 45° 箭頭手肘軌跡，有煞車不拖戲地控制 1.5–2.5 秒下放至胸骨中下段兩側高度，感受到胸肌深層拉開停 0.5 秒（底部不彈跳）。",
              "帶著爆發意圖推起並想像「把雙手肱二頭肌往胸口中線夾靠」，頂峰不敲擊啞鈴，維持持續張力。"
            ],
            commonMistakes: [
              "錯誤：大重量時屁股抬離椅面代償 → 修正：臀部全程輕貼椅面，腳掌往前下方蹬地而非往上蹬。",
              "錯誤：手腕向後過度背屈 → 修正：讓啞鈴重心直落於前臂骨正上方。"
            ],
            loadAdjustment:
              "建議單手 16–22kg 起跳；若雙手各 25kg 都能標準做滿 4×10（RIR 1–2），可把 45kg 彈力帶繞過椅背做複合阻力啞鈴臥推，或啟用 3–4 秒慢離心／底部停頓 1.5 秒破限工具（無需為此特別接桿）。",
            videos: makeVideos(
              "臥推 肩痛 呼吸",
              "臥推越重肩膀越痛 死夾肩胛骨",
              "dumbbell bench press mistakes form",
              "搜尋「金剛熊說康復 臥推越重肩膀越痛」",
              [
                {
                  id: "tVVdBdFUEjU",
                  label: "🐻 金剛熊：拒絕死夾肩胛",
                  author: "David Miao | 金剛熊說康復",
                  title: "臥推越重肩膀越痛？死夾肩胛骨反而毀了你的肩關節！"
                },
                {
                  id: "hWbUlkb5Ms4",
                  label: "🏆 全球最高觀看：完美臥推 5 步驟",
                  author: "Jeff Nippard",
                  title: "How To Bench Press With Perfect Technique (5 Steps)"
                },
                {
                  id: "QsYre__-aro",
                  label: "🏆 旗艦修正：啞鈴臥推 5 大錯誤",
                  author: "Jeremy Ethier",
                  title: "STOP Doing Dumbbell Press Like This (5 Mistakes Slowing Your Chest Gains)"
                }
              ]
            )
          },
          {
            id: "d4-db-bent-row",
            name: "俯身雙手啞鈴划船（免接桿｜下背微痠秒切 45° 胸靠划船）",
            enName: "Bent-Over Two-Arm Dumbbell Row",
            equipment: "25kg 可調式啞鈴 × 2（完全免接桿，上限同為 50kg）",
            targetMuscles: ["整體背部厚度（中斜方、菱形肌、背闊肌）", "後側鏈抗屈曲核心穩定"],
            sets: 4,
            reps: "8–12",
            rir: "1–2",
            restSeconds: 120,
            tempo: "2-1-X-0",
            whyHighROI:
              "省下 4–5 分鐘拆裝槓鈴的最高效升級！雙手 25kg×2 同樣具備 50kg 總負重上限，啞鈴還允許手腕採更友善的 45° 半對握並讓肩胛活動更自然，同時練到背部厚度與後側鏈核心剛性。",
            davidMiaoBreathing:
              "David Miao 指出「俯身划船腰痠多半來自腹壓失守」。站姿雙腳踩穩足底三點，採 RDL 屈髖前傾約 35–45° 定好脊柱中立後，先吸滿 360° 腹腔氣囊罩住腰椎；發力往骨盆褲袋／下腹拉起時短促穩定吐氣（不漏掉腹壓），下放有煞車控制時吸氣回滿腔壓。",
            setupAndExecution: [
              "雙腳與肩同寬站穩，膝蓋微彎約 15–20°，臀部後推使軀幹前傾約 35–45°，脊椎保持自然平直不駝背、不仰頭。",
              "雙手自然垂放持啞鈴（採對握或 45° 半對握，手指勾握減少二頭搶戲）。",
              "底部不彈跳，帶著爆發意圖先沉肩再把兩側手肘往「下腹／腰際褲袋方向」劃弧拉起，頂峰微停 0.5–1 秒擠壓中背與背闊。",
              "有煞車不拖戲地控制 1.5–2.5 秒下放回手臂微伸直位置，全程軀幹角度像雕像一樣固定不甩腰。"
            ],
            commonMistakes: [
              "錯誤：做到後半段上半身越抬越直、用斜方肌聳肩硬拉 → 修正：鎖死 45° 俯身角，抬直即代表該停組或降重。",
              "錯誤：拉向胸口上方導致肩前擠壓 → 修正：改拉向肚臍／褲袋方向。"
            ],
            loadAdjustment:
              "【連練第 4 天防呆開關】：因週三剛練完腿日 A，若今天感覺下背微痠，免猶豫直接把椅背拉到 45° 改做「45° 胸靠啞鈴划船」卸除腰部負擔！俯身版建議單手 14–18kg 起跳，4×12 皆穩且核心不漏氣時單手加 2kg。",
            videos: makeVideos(
              "划船 呼吸 背部",
              "俯身啞鈴划船 練背",
              "bent over dumbbell row form",
              "搜尋「金剛熊說康復 划船 呼吸」與「Bent-Over Dumbbell Row」",
              [
                {
                  id: "kaf1y8XMt24",
                  label: "🐻 金剛熊：正確划船與呼吸應用",
                  author: "David Miao | 金剛熊說康復",
                  title: "《器械康復與呼吸應用》丨正確的杠鈴划船"
                },
                {
                  id: "9VNvPkF-898",
                  label: "🐻 金剛熊：划船姿勢不對等於白練",
                  author: "David Miao | 金剛熊說康復",
                  title: "划船姿勢不對，練背等於白練！"
                },
                {
                  id: "6gvmcqr226U",
                  label: "🏆 專項示範：俯身雙手啞鈴划船",
                  author: "PureGym",
                  title: "How To Do A Dumbbell Bent Over Row"
                },
                {
                  id: "kBWAon7ItDw",
                  label: "🏆 旗艦修正：俯身划船避錯指南",
                  author: "Jeremy Ethier",
                  title: "How To PROPERLY Barbell Row For A Bigger Back (Stop Making These Mistakes!)"
                }
              ]
            )
          },
          {
            id: "d4-incline-flye",
            name: "15°–30° 微上斜啞鈴飛鳥（椅背 30°｜極致胸肌拉伸）",
            enName: "15°–30° Incline Dumbbell Flye",
            equipment: "6kg 或輕配重 25kg 啞鈴 × 2 ＋ 健身椅（調至 30°）",
            targetMuscles: ["胸大肌內側與鎖骨上束（純水平內收）"],
            sets: 3,
            reps: "12–15",
            rir: "1",
            restSeconds: 80,
            tempo: "2-1-X-0",
            whyHighROI:
              "比 0° 平板飛鳥角度更互補、更保護前肩囊！排除三頭肌疲勞影響，純粹利用胸肌最長拉伸位榨乾週四胸部的肌肥大訊號；做完後椅背維持 30° 直接接下一個後束飛鳥，零切換時間。",
            davidMiaoBreathing:
              "打開手臂時有煞車不拖戲（1.5–2.5 秒）邊吸氣下放，讓肋骨柔和向兩側打開、胸骨微抬（不可聳肩）；底部微停不彈跳，合攏時吐氣果斷收攏，感受肋骨下沉收納並「用大臂內側夾緊胸口」而非只是雙手碰在一起。",
            setupAndExecution: [
              "椅背調至 15°–30°，手肘保持微彎約 20–25°（全程固定這個微彎弧度，不可變成臥推）。",
              "雙手像抱一棵大樹一樣有煞車不拖戲（1.5–2.5 秒）向兩側斜下方展開，下放至大臂略低於軀幹高度（感到胸肌充分拉開且肩膀舒適即停，切忌過度沉肘拉傷肩囊）。",
              "底部微停 0.5 秒不彈跳後，帶著爆發意圖用「手肘內側互相靠近」的意念果斷合攏至胸口上方約 3/4 高度即停（保留張力，啞鈴不互撞）。"
            ],
            commonMistakes: [
              "錯誤：手肘放太低超過肩膀極限 → 修正：感覺前三角或肩囊拉扯就立刻少放 5 公分。",
              "錯誤：合攏到最頂端完全沒阻力 → 修正：舉到雙手距離約 15–20 公分即可停下進入下一次。"
            ],
            loadAdjustment:
              "飛鳥重軌跡不重數字！建議從 6–8kg 起手，1.5–2.5 秒有煞車下放、底部微停不彈跳並果斷合攏即可；全部 3×15 完美控制底部停頓再加 1–2kg。",
            videos: makeVideos(
              "夾胸 胸大肌 握法",
              "夾胸 坐姿 胸肌",
              "dumbbell chest fly proper form",
              "搜尋「金剛熊說康復 夾胸」與「胸大肌精準指南」",
              [
                {
                  id: "6STyWTEGXYc",
                  label: "🐻 金剛熊：夾胸握法＋坐姿關鍵",
                  author: "David Miao | 金剛熊說康復",
                  title: "夾胸動作做對了嗎？握法+坐姿決定效果！"
                },
                {
                  id: "H2QDTZsi1Z8",
                  label: "🐻 金剛熊：胸大肌精準訓練指南",
                  author: "David Miao | 金剛熊說康復",
                  title: "胸大肌精準訓練指南"
                },
                {
                  id: "eozdVDA78K0",
                  label: "🏆 全球高觀看：啞鈴飛鳥示範",
                  author: "ScottHermanFitness",
                  title: "How To: Dumbbell Flys On A Flat Bench"
                },
                {
                  id: "rk8YayRoTRQ",
                  label: "🏆 常見修正：啞鈴飛鳥避錯",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "FIX THESE Dumbbell Chest Fly Mistakes!"
                }
              ]
            )
          },
          {
            id: "d4-rear-delt",
            name: "30° 胸靠上斜凳啞鈴後束飛鳥（免調椅背直接翻身趴）",
            enName: "Chest-Supported Rear Delt Flye",
            equipment: "6kg 可調式啞鈴 × 2 ＋ 健身椅（維持 30°）",
            targetMuscles: ["後三角肌", "肩胛外展穩定"],
            sets: 3,
            reps: "14–18",
            rir: "0–1",
            restSeconds: 65,
            tempo: "2-0-X-1",
            whyHighROI:
              "承接上一動 30° 椅背零調整時間，轉身俯趴拿 6kg 啞鈴立刻開練！精準雕琢後三角肌打造 3D 圓潤肩線，同時徹底避免站姿俯身甩腰代償。",
            davidMiaoBreathing:
              "胸口輕貼 30° 斜凳，吐氣收好肋骨；舉起啞鈴時順暢吐氣並想像「把拳頭往左右兩側牆壁遠遠掃出去（往外擴張而非往中間死夾肩胛骨）」，這樣中斜方才不會搶走後束的工作！",
            setupAndExecution: [
              "趴於 30° 斜凳上，雙手各持輕配重啞鈴（3–6kg），掌心朝向後方或採對握微內旋。",
              "保持手肘微彎，底部不晃動彈跳，手臂帶著果斷意圖朝身體斜側方約 45°–60° 向外掃開。",
              "舉到與地面平行即可停頓 0.5–1 秒感受肩膀正後方發酸發脹，有煞車控制 1.5–2.5 秒回底部（留張力不碰在一起）。"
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
              "dumbbell rear delt fly form",
              "搜尋「金剛熊說康復 三角肌後束」",
              [
                {
                  id: "Ku2Ew37vRvM",
                  label: "🐻 金剛熊：後束往後拉正解",
                  author: "David Miao | 金剛熊說康復",
                  title: "練半天肩膀沒感覺？別再從身前划船了，往後拉才是正解！"
                },
                {
                  id: "d1QEddtoOq0",
                  label: "🏆 高觀看專項：啞鈴後束飛鳥",
                  author: "Colossus Fitness",
                  title: "How To Dumbbell Reverse Fly PROPERLY | MAXIMIZE REAR DELTS"
                },
                {
                  id: "sIQNCJ6Xwsk",
                  label: "🏆 動作示範：胸靠後束飛鳥",
                  author: "Andrew Kwong (DeltaBolic)",
                  title: "The PERFECT Chest-Supported Rear Delt Fly"
                }
              ]
            )
          },
          {
            id: "d4-arm-superset",
            name: "拮抗超級組：75° 靠背啞鈴鎚式彎舉 ＋ 過頭上斜啞鈴三頭屈伸",
            enName: "Superset: 75° Seated Hammer Curl + Overhead DB Triceps Extension",
            equipment: "25kg 或 6kg 可調式啞鈴 × 2 ＋ 健身椅（調至 75° 兩動作共用）",
            targetMuscles: ["肱肌與肱橈肌（手臂側面粗度與前臂）", "肱三頭肌長頭（極致 SMH 拉伸）"],
            sets: 3,
            reps: "10–14（兩動作連做）",
            rir: "1",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "高 CP 值不拘泥重複的極致體現！實證研究證實過頭三頭屈伸增肌效率高出平舉／碎顱者約 40% 且更護肘；兩動作共用 75° 椅背——靠背坐姿直接杜絕鎚式彎舉甩腰借力，做完免離椅直接舉過頭接三頭屈伸，把週四總時長壓進 68 分鐘！",
            davidMiaoBreathing:
              "【A 鎚式彎舉】背靠 75° 椅墊踩穩足底，吸氣有煞車下放 1.5–2.5 秒（底部不彈跳），吐氣果斷向上彎舉，手腕全程如握鐵鎚保持剛性中立不勾腕。【B 過頭三頭屈伸】舉高前先吐氣壓低肋骨貼穩椅背防止拱腰；吸氣有煞車控制 1.5–2.5 秒往後頸深處充分拉伸三頭長頭（微停 0.5 秒不彈跳），吐氣帶著爆發意圖伸直雙臂。",
            setupAndExecution: [
              "椅背順勢調至 75°（從 30° 一扳到位），臀部與上背貼穩椅面、雙腳踩實地面。",
              "【動作 A｜鎚式彎舉】：雙手對握（掌心相對、拇指朝上）各持一隻啞鈴，手肘鎖定於體側不前晃，彎舉至肩前高度微停，控制下放至接近伸直。完成 10–14 下。",
              "【動作 B｜過頭上斜三頭屈伸】：不休息！雙手直接舉起這對啞鈴（採對握各持一隻，或雙手合托其中一隻較重啞鈴）至耳側斜上方，上臂固定朝天，控制屈肘下放深拉伸後吐氣推直，完成 10–14 下。",
              "兩動作連續完成算 1 輪，休息 90 秒，共執行 3 輪。"
            ],
            commonMistakes: [
              "錯誤：鎚式彎舉手腕內勾或聳肩借力 → 修正：緊靠 75° 椅背、手腕像握鐵鎚維持剛性直線。",
              "錯誤：過頭屈伸為追求下放深度而狂挺腰離墊 → 修正：吐氣關緊下肋骨、下背穩貼椅墊，若單手握 1 隻更順手也可用單臂過頭屈伸交替。"
            ],
            loadAdjustment:
              "雙手對握各拿 6–10kg 即可兩動作直接共用零換片（或鎚式雙手各 8–10kg、過頭共托其中一隻 12–16kg）。任一動作先失守借力即停組；全數標準做滿 3×14 後再漸進加 1–2kg。",
            videos: makeVideos(
              "肱肌 鎚式彎舉 頸後臂屈伸",
              "肱肌握法 長頭臂屈伸",
              "hammer curl overhead dumbbell tricep extension form",
              "黃金雙金剛熊直接對口肱肌握法與三頭長頭法則，附全球高觀看示範",
              [
                {
                  id: "MTjkqxlgDg4",
                  label: "🐻 金剛熊：握對啞鈴才能練大肱肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "先把啞鈴握對，才能把肱肌練大"
                },
                {
                  id: "Gmp3VgWgQkI",
                  label: "🐻 金剛熊：過頭三頭長頭黃金法則",
                  author: "David Miao | 金剛熊說康復",
                  title: "頸後臂屈伸，雙手不如單手！揭秘長頭訓練的黃金法則"
                },
                {
                  id: "zC3nLlEvin4",
                  label: "🏆 全球高觀看：啞鈴鎚式彎舉",
                  author: "ScottHermanFitness",
                  title: "How To: Dumbbell Hammer Curl"
                },
                {
                  id: "-Vyt2QdsR7E",
                  label: "🏆 全球高觀看：過頭三頭屈伸",
                  author: "ScottHermanFitness",
                  title: "How To: Standing Overhead Dumbbell Tricep Extension"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "上肢綜合日降壓 ＋ 週四 10 分鐘髖骨盆專項（4 + 10 分鐘）",
          duration: "4 分鐘 ＋ 10 分鐘專項",
          detail: "先用免門框靠牆胸肌拉伸與嬰兒式鬆開胸背張力，接著趁體溫高直接進入每週第 2 次「10 分鐘髖骨盆彈性活化」，同步幫週三腿日排酸。",
          items: [
            { name: "靠牆轉體胸大肌伸展（免門框）", duration: "各側 30 秒", seconds: 30, cue: "前臂平貼牆面、雙肩下沉，輕輕轉開軀幹配合長吐氣伸展胸大肌。" },
            { name: "寬膝嬰兒式斜前延伸（拉背闊＋三頭）", duration: "45 秒", seconds: 45, cue: "雙手向前延伸貼地，額頭放鬆著墊，做 5 次深吸慢吐釋放上背與手臂張力。" },
            { name: "週四專項銜接：10 分鐘髖骨盆彈性活化", duration: "10 分鐘", seconds: 600, cue: "直接點擊下方按鈕進入專區，完成骨盆時鐘臀橋＋青蛙式＋半跪髖屈肌（兼解週三腿痠）。" }
          ],
          linkSexualHealth: true
        }
      },

      {
        id: "day-5",
        code: "LOWER",
        title: "Day 5｜腿日 B（後側鏈 RDL＋深蹲＋保加利亞＋腿後勾＋小腿＋免門框 3D 核心）",
        subtitle: "彈力帶複合破限 × 週五高 CP 複用保加利亞分腿蹲與單腳提踵 × 100% 免門框核心",
        recommendedDay: "週五 19:15–20:33",
        estimatedMinutes: 78,
        focusMuscles: ["膕繩肌（伸髖＋屈膝雙軌道）", "臀大肌與股四頭肌", "小腿腓腸/比目魚（每週 2 練）", "3D 抗旋轉核心"],
        prepRoutine: [
          {
            stepTag: "Step 1｜微解鎖",
            name: "單球臀中肌/梨狀肌微釋放 ＋ 足底三點喚醒",
            duration: "2 分鐘",
            tools: "單按摩球",
            detail:
              "坐姿翹腳成 4 字型，單球按壓臀中肌與梨狀肌痛點各側 35 秒釋放週三腿日張力；起身赤腳踩單球快速喚醒雙側足底三點各 25 秒。",
            videos: makeVideos(
              "臀肌 梨狀肌 放鬆",
              "臀部不對稱 足踝",
              "glute medius piriformis ball release",
              "搜尋「金剛熊說康復 臀部不對稱」與「足踝」",
              [
                {
                  id: "RpV2HNsOBro",
                  label: "🐻 金剛熊：改善臀部不對稱",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀部出現不對稱？4個訓練動作教你改善"
                },
                {
                  id: "GN4ZvkKJ55M",
                  label: "🐻 金剛熊：足踝功能高效訓練",
                  author: "David Miao | 金剛熊說康復",
                  title: "如何讓足踝功能訓練的效果更高效？"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜骨盆歸位與髖鉸鏈",
            name: "金剛熊骨盆歸位熱身 ＋ 徒手髖鉸鏈與翹臀圈深蹲",
            duration: "2.5 分鐘",
            tools: "翹臀圈 ＋ 瑜珈墊",
            detail:
              "先執行金剛熊骨盆歸位建立 360° 腹壓，接著徒手做 10 次髖鉸鏈（感覺屁股往後推、大腿後側緊繃）＋ 10 次翹臀圈徒手深蹲，喚醒後側鏈與膝蓋對位。",
            videos: makeVideos(
              "骨盆 深蹲 呼吸",
              "髖關節 骨盆歸位 熱身",
              "hip hinge warmup glute loop",
              "搜尋「金剛熊說康復 深蹲前必做」",
              [
                {
                  id: "nrZmaXvFKfM",
                  label: "🐻 金剛熊：深蹲前骨盆瞬間歸位",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲前必做！這個熱身讓你的骨盆瞬間歸位！"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "🐻 金剛熊：臀部發力活化",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                }
              ]
            )
          },
          {
            stepTag: "Step 3｜主項遞增暖身",
            name: "RDL 2 組遞增升溫（校對膝微彎 15° 與 360° 腹壓）",
            duration: "3 分鐘",
            tools: "雙啞鈴或槓鈴 ＋ 45kg 彈力帶",
            detail:
              "直接用第 1 主項 RDL 執行：50% 重量（免彈力帶）× 8 下確認屈髖不圓腰 → 休 45 秒 → 70% 重量（或空桿＋彈力帶）× 4 下校準張力平滑 → 休 60 秒進正式組。",
            videos: makeVideos(
              "硬拉 呼吸 盆底肌",
              "直腿硬拉 告別腰酸",
              "romanian deadlift warmup form",
              "暖身階段先確認全程頂端吸氣換氣、不悶氣",
              [
                {
                  id: "tzEtyLbWOTg",
                  label: "🐻 金剛熊：硬拉告別腰酸",
                  author: "David Miao | 金剛熊說康復",
                  title: "直腿硬拉別把腰挺太直！告別彈響髖與站立腰酸！"
                },
                {
                  id: "_oyxCn2iSjU",
                  label: "🏆 全球高觀看：RDL 完美教學",
                  author: "Jeff Nippard",
                  title: "HOW TO DO ROMANIAN DEADLIFTS (RDLs)"
                }
              ]
            )
          }
        ],
        exercises: [
          {
            id: "d5-banded-rdl",
            name: "彈力帶複合阻力槓鈴／雙啞鈴 RDL",
            enName: "Banded Barbell / Dumbbell Romanian Deadlift",
            equipment: "雙 25kg 啞鈴直出（或接桿成槓鈴最高 ~50kg）＋ 45kg 彈力帶（腳踩免門框）",
            targetMuscles: ["膕繩肌", "臀大肌（頂峰與離心雙重高張力）", "下背等長穩定"],
            sets: 4,
            reps: "8–10",
            rir: "2",
            restSeconds: 150,
            tempo: "2-1-X-0",
            whyHighROI:
              "居家破限神級組合！把 45kg 彈力帶踩在腳底並繞過槓鈴兩側（若懶得組槓鈴，也可直接雙手各拿 25kg 啞鈴同時握住腳踩的彈力帶兩端！），在伸髖頂峰疊加巨大阻力，徹底釋放居家 50kg 天花板。",
            davidMiaoBreathing:
              "務必遵守 David Miao 硬舉內壓原則：起槓前站直先做 360° 吸氣灌滿腹腔（不要在底部圓背時才倉促吸氣！），維持核心氣囊保護脊椎有煞車不拖戲下放 1.5–2.5 秒、底部不彈跳；帶著爆發意圖伸髖拉起過膝蓋最重區間後吐氣，站直完全換氣進入下一次，嚴禁連做 8 下悶死氣傷害盆底肌。",
            setupAndExecution: [
              "將 45kg 彈力帶兩端套在槓鈴兩側（或雙手各抓一端配雙啞鈴），雙腳與肩同寬直接踩實彈力帶中段（足底三點壓穩防滑動）。",
              "若彈力帶張力偏強，先以 20–30kg 配重＋彈力帶測試軌跡平滑度。",
              "屈髖後推臀部、膝蓋微彎鎖定 15°，有煞車不拖戲（1.5–2.5 秒）讓重量貼腿滑至小腿上段微停 0.5 秒（不彈跳），再帶著爆發意圖伸髖推回站直。"
            ],
            commonMistakes: [
              "錯誤：在底部鬆掉核心憋氣硬拉 → 修正：每次下放前都在頂端建立完整 360° 腔壓。",
              "錯誤：彈力帶沒踩對稱導致左右拉力不均 → 修正：雙腳踩點距中心等寬。"
            ],
            loadAdjustment:
              "【連練第 5 天防呆原則】：因距週三腿日 A 僅 48 小時，本項嚴守 RIR 2（不拼力竭）！全做滿 4×10 且腰部零緊繃後每次加 2.5–5kg。",
            videos: makeVideos(
              "硬拉 呼吸 盆底肌",
              "硬拉 內傷 呼吸",
              "banded romanian deadlift form",
              "搜尋「金剛熊說康復 硬拉 呼吸」",
              [
                {
                  id: "tzEtyLbWOTg",
                  label: "🐻 金剛熊：硬拉告別腰酸",
                  author: "David Miao | 金剛熊說康復",
                  title: "直腿硬拉別把腰挺太直！告別彈響髖與站立腰酸！"
                },
                {
                  id: "exZXpneZqNI",
                  label: "🐻 金剛熊：硬拉與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "《呼吸與訓練》寬距蹲與硬拉對盆底肌的破壞"
                },
                {
                  id: "jaRAR9l1e2o",
                  label: "🏆 動作示範：彈力帶複合 RDL",
                  author: "RZN Athletics",
                  title: "Banded Romanian Deadlift Demo"
                }
              ]
            )
          },
          {
            id: "d5-heel-squat",
            name: "腳跟墊高高腳杯深蹲",
            enName: "Heel-Elevated Goblet Squat",
            equipment: "25kg 可調式啞鈴 × 1 ＋ 穩固墊高物（2–3cm 硬墊或槓片）",
            targetMuscles: ["股四頭肌極致拉伸與刺激（膝蓋前推最大化）"],
            sets: 3,
            reps: "10–14",
            rir: "2",
            restSeconds: 120,
            tempo: "2-1-X-0",
            whyHighROI:
              "腳跟墊高 2–3 公分立刻解放踝關節背屈限制，讓膝蓋大幅安全前移、上半身保持直立無圓腰，將全週股四頭肌直接訓練量推上黃金 13 組（週三 7 組＋週五 6 組）！",
            davidMiaoBreathing:
              "墊高腳跟後仍要確保「大腳趾球與小腳趾球踩死地面」，頂端吸滿 360° 腹壓有煞車不拖戲下蹲 1.5–2.5 秒到底部大腿貼近小腿，微停 0.5 秒不彈跳，帶著爆發意圖推起過半後吐氣。",
            setupAndExecution: [
              "找兩塊等厚、防滑穩固的硬墊或扁平槓片墊於腳跟下約 2–3 公分（前腳掌踩實地面）。",
              "雙手捧高腳杯啞鈴緊貼胸前，手肘微朝下夾住、下肋骨收納不頂飛。",
              "有煞車不拖戲（1.5–2.5 秒）垂直下蹲至不眨眼的最深處，微停 0.5 秒感受股四頭極致拉伸且底部不彈跳，再帶著爆發意圖推起。"
            ],
            commonMistakes: [
              "錯誤：墊太高導致前腳掌重心前滑 → 修正：墊高 2–3 公分即可，務必防滑。",
              "錯誤：週五連練第 5 天拼到力竭塌腰 → 修正：嚴守 RIR 2，保留品質給後面的保加利亞分腿蹲與週六拳擊。"
            ],
            loadAdjustment:
              "建議 14–20kg 起跳；全做滿 3×14（RIR 2）再逐步加至 25kg 滿載（封頂後啟用底部停頓 1.5 秒或雙手前蹲破限）。",
            videos: makeVideos(
              "蹲不下去 足踝",
              "深蹲 膝蓋痛 距骨",
              "heel elevated goblet squat quads",
              "搜尋「金剛熊說康復 蹲不下去 足踝」",
              [
                {
                  id: "-Nnwk8lcXZE",
                  label: "🐻 金剛熊：足踝卡死解法",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲下不去腳踝總卡死？練腿前先搞小腿，足背屈暴漲30度！"
                },
                {
                  id: "RUXLuZ_GLrE",
                  label: "🏆 動作示範：腳跟墊高高腳杯深蹲",
                  author: "nutritioneering",
                  title: "Heel Elevated Goblet Squat For Blasting Quads"
                }
              ]
            )
          },
          {
            id: "d5-bss",
            name: "保加利亞分腿蹲（週五第 2 練｜微偏臀深拉伸版）",
            enName: "Bulgarian Split Squat (Glute-Biased Stance)",
            equipment: "25kg 可調式啞鈴 × 2（或單隻對側負重）＋ 健身椅／普通椅子",
            targetMuscles: ["臀大肌極致深拉伸", "前腳股四頭肌", "骨盆單邊水平穩定"],
            sets: 3,
            reps: "8–12 / 側",
            rir: "1–2",
            restSeconds: 90,
            tempo: "2-1-X-0",
            whyHighROI:
              "高 CP 值王牌每週 2 練全面升級！取代原本較弱的向後跨步弓箭步；週五站距可比週三略遠半個腳掌並微前傾 15°，把更多深拉伸張力送進臀大肌，同時補齊被取代的單腿臀橋單邊刺激（且深拉伸臀肌肥大效果更強）！",
            davidMiaoBreathing:
              "前腳足底三點扎根、後腳輕搭椅面不死蹬；頂端吸氣建立核心腹壓，有煞車下蹲 1.5–2.5 秒讓臀部往斜後下方摺疊拉滿，底部微停 0.5 秒不彈跳，前腳全腳掌推地起身過半後吐氣，保持兩側骨盆完全水平不傾斜。",
            setupAndExecution: [
              "坐於健身椅（或靠牆穩固椅子）邊緣伸直前腳定位，週五可將前腳再往前微移約半個腳掌，軀幹自然前傾約 15°（偏臀大肌拉伸軌道）。",
              "雙腳維持與骨盆同寬的兩條平行軌道，絕不排成一條線；先從較弱側腳開練。",
              "有煞車控制 1.5–2.5 秒往斜後下方坐入前側髖關節，蹲至前大腿平行地面或略低，微停 0.5 秒不彈跳後以臀股合力推起。"
            ],
            commonMistakes: [
              "錯誤：站成走鋼索一直線導致重心狂晃 → 修正：兩腳左右拉寬與骨盆同寬。",
              "錯誤：後腳過度蹬椅或圓腰塌胸 → 修正：90% 重量放前腳掌，脊椎隨前傾保持直線。"
            ],
            loadAdjustment:
              "可延續週三保加利亞分腿蹲的重量紀錄同步推進！兩側都穩做 3×12（RIR 1–2）且骨盆零歪斜後，下次合計加 2kg。",
            videos: makeVideos(
              "臀部不對稱 分腿蹲",
              "保加利亞分腿蹲 正確姿勢",
              "bulgarian split squat glute bias",
              "已置頂您指定的保加利亞分腿蹲教學影片，並附金剛熊臀部不對稱改善解析",
              [
                {
                  id: "-TAXvBnVh_4",
                  label: "⭐ 指定教學：保加利亞分腿蹲正確姿勢",
                  author: "身体升级",
                  title: "別再把保加利亞分腿蹲搞砸了（正確姿勢！）"
                },
                {
                  id: "RpV2HNsOBro",
                  label: "🐻 金剛熊：改善臀部不對稱",
                  author: "David Miao | 金剛熊說康復",
                  title: "臀部出現不對稱？4個訓練動作教你改善"
                },
                {
                  id: "e4DUtW9Cank",
                  label: "🐻 金剛熊：腿部肌肉失衡糾正",
                  author: "David Miao | 金剛熊說康復",
                  title: "腿部肌肉失衡的糾正訓練"
                }
              ]
            )
          },
          {
            id: "d5-band-hamstring",
            name: "瑜珈墊毛巾滑行腿後勾（免門框膕繩肌屈膝）",
            enName: "Supine Towel / Slider Hamstring Curl",
            equipment: "光滑地板＋小毛巾／滑順襪子 ＋ 瑜珈墊（完全免門框）",
            targetMuscles: ["膕繩肌（屈膝功能＋股二頭肌短頭，全週唯一不可取代）"],
            sets: 3,
            reps: "12–15",
            rir: "0–1",
            restSeconds: 75,
            tempo: "2-0-X-1",
            whyHighROI:
              "全週唯一一個「屈膝（Knee Flexion）」膕繩肌動作！RDL 只練伸髖，練不到股二頭肌短頭；毛巾滑行腿後勾 100% 免門框就能完美取代健身房腿彎舉機並保護前十字韌帶。",
            davidMiaoBreathing:
              "低位臀橋起手先吐氣收緊下肋骨與微後傾骨盆，絕不讓腰部塌陷！雙腳跟往前滑出伸直時吸氣有煞車控制 1.5–2.5 秒（底部臀部不碰地、不反彈），用大腿後側帶著果斷意圖勾回時吐氣收縮。",
            setupAndExecution: [
              "穿滑順襪子或腳跟踩兩條小毛巾在光滑地板，仰躺於瑜珈墊末端。",
              "吐氣抬起臀部離開地面約 5–10 公分進入低位臀橋（保持骨盆微後傾、下背平直）。",
              "有煞車控制 1.5–2.5 秒將雙腳跟平順向前滑出至腿接近伸直（臀部全程懸空不摔地），再以大腿後側爆發勾回起始位並頂峰停 1 秒。"
            ],
            commonMistakes: [
              "錯誤：滑出去時腰部過度反弓 → 修正：收緊下腹保持骨盆微後傾，臀部離地 5–10 公分即可。",
              "錯誤：初期力氣不夠無法勾回 → 修正：先採「雙腳慢滑出（3 秒）→ 臀部落地輕鬆收回」練離心 2 週即可完整勾回。"
            ],
            loadAdjustment:
              "雙腳滑行張力就極強！穩做 3×15（RIR 0–1）後可進階為「雙腳勾回＋單腳控制滑出」或單腳滑行腿後勾。",
            videos: makeVideos(
              "膕繩肌 膝痛",
              "膕繩肌 功能解剖",
              "sliding hamstring curl form",
              "搜尋「金剛熊說康復 膕繩肌」",
              [
                {
                  id: "jemTnhf8xOE",
                  label: "🐻 金剛熊：膕繩肌功能解剖",
                  author: "David Miao | 金剛熊說康復",
                  title: "腘繩肌：被忽視的全身功能核心與解剖奧秘"
                },
                {
                  id: "Dlazt593cuA",
                  label: "🏆 高觀看示範：強化膕繩肌滑行勾",
                  author: "The FARM with Dr. Beau Beard",
                  title: "A Simple Way to Build Stronger Hamstrings"
                },
                {
                  id: "UaecXxAgsKA",
                  label: "🏆 動作示範：仰臥滑行腿後勾",
                  author: "Theory of Motion Exercise Library",
                  title: "Sliding Hamstring Curl"
                }
              ]
            )
          },
          {
            id: "d5-calf-raise",
            name: "單腳站姿負重提踵（底部防彈跳停 2 秒｜週五第 2 練）",
            enName: "Single-Leg Standing Dumbbell Calf Raise",
            equipment: "25kg 可調式啞鈴 × 1 ＋ 穩固墊高物（厚墊／槓片／階梯）",
            targetMuscles: ["腓腸肌", "比目魚肌（足踝穩定基底）"],
            sets: 3,
            reps: "12–16 / 側",
            rir: "0–1",
            restSeconds: 60,
            tempo: "2-2-X-1",
            whyHighROI:
              "小腿肌耐勞且恢復極快，科學實證「每週 2 練（合計 6 組）」成長幅度遠勝每週 1 練！底部死停 2 秒徹底關掉阿基里斯腱回彈，同時強化足底推進力與週六拳擊步法彈性。",
            davidMiaoBreathing:
              "一手輕扶牆壁或健身椅維持平衡，同側手拿啞鈴；有煞車下放吸氣並於最低拉伸點完整數滿 2 秒；吐氣發力由「大腳趾球」主導垂直向上墊至最高點（避免腳踝往外側翻成鐮刀腳）。",
            setupAndExecution: [
              "前腳掌踩穩階梯邊緣或穩固墊高物，腳跟完全懸空。",
              "膝蓋近乎伸直（微彎 5° 防鎖死），控制 1.5–2.5 秒下放腳跟至最低點充分拉長小腿與足底，**底部停滿 2 秒**徹底消除肌腱反彈。",
              "吐氣果斷向上墊腳至最高點停 1 秒，確保發力線通過大拇趾與二拇趾球。"
            ],
            commonMistakes: [
              "錯誤：像彈簧一樣快速上下彈跳 → 修正：強制每下底部數滿「一秒、兩秒」再起。",
              "錯誤：腳踝外翻 → 修正：刻意把發力重心壓向大腳趾球。"
            ],
            loadAdjustment:
              "與週三提踵共用重量進度！從徒手或 6–10kg 開始，3×16 都能底部停滿 2 秒再加 2kg。",
            videos: makeVideos(
              "小腿 足踝 提踵",
              "男生小腿太細 如何練粗",
              "Jeff Nippard calf raise stretch pause",
              "搜尋「金剛熊說康復 小腿訓練」",
              [
                {
                  id: "B6ZE47o-vyA",
                  label: "🐻 金剛熊：男生小腿太細如何練粗",
                  author: "David Miao | 金剛熊說康復",
                  title: "男生小腿太細，如何練粗？這個問題之前也困惑了阿諾德·施瓦辛格很長一段時間"
                },
                {
                  id: "-Nnwk8lcXZE",
                  label: "🐻 金剛熊：小腿與足背屈暴漲 30°",
                  author: "David Miao | 金剛熊說康復",
                  title: "深蹲下不去腳踝總卡死？練腿前先搞小腿，足背屈暴漲30度！"
                },
                {
                  id: "-qsRtp_PbVM",
                  label: "🏆 全球高觀看：科學練大小腿",
                  author: "Jeff Nippard",
                  title: "How To FORCE YOUR CALVES To Grow With Smarter Training Methods"
                }
              ]
            )
          },
          {
            id: "d5-core-antirot",
            name: "免門框 3D 抗旋轉核心：McGill 鳥狗式／高平板啞鈴拖拉 ＋ 側棒式",
            enName: "No-Anchor 3D Anti-Rotation Core: Bird-Dog / Plank DB Pull-Through + Side Plank",
            equipment: "瑜珈墊 ＋ 6kg 可調式啞鈴 × 1（進階用，完全免門框）",
            targetMuscles: ["腹斜肌（抗旋轉＋抗側屈）", "腹橫肌 360° 環狀剛性", "臀中肌與多裂肌"],
            sets: 3,
            reps: "8–10 次/側 ＋ 側棒 25–35 秒/側",
            rir: "1–2",
            restSeconds: 60,
            tempo: "2-2-1-0",
            whyHighROI:
              "100% 免門框取代原本帕洛夫抗旋轉！結合全球護腰權威 Stuart McGill Big 3 的鳥狗式＋側棒式（進階升級為高平板慢速啞鈴橫向拖拉），在單張瑜珈墊上就能完整建構 3D 立體脊椎保護罩，同時直接強化週六拳擊旋轉核心穩定！",
            davidMiaoBreathing:
              "【鳥狗式／高平板啞鈴拖拉】：全程把下肋骨收在骨盆正上方、像背部放了一杯水不可晃動！吸氣準備、慢吐氣時伸展對側手腳（或單手慢拖啞鈴穿過胸下），停頓 2 秒感受整圈腰腹像鐵桶收緊不歪盆。【側棒式】：鼻吸口吐保持耳肩髖踝一直線，嚴禁憋氣。",
            setupAndExecution: [
              "【動作 A｜基礎版：McGill 鳥狗式】：四足跪姿雙手在肩下、膝在髖下，吐氣收緊腹壁，緩慢將右手前伸握拳＋左腳往後蹬直（腳跟向後推、絕不抬太高折腰！），頂點握拳憋核心停 2 秒，收回不碰地再做，每側 8–10 下。",
              "【動作 A｜進階版：高平板啞鈴橫向拖拉】：高平板撐姿雙腳略寬於肩防翻轉，一隻 6kg 啞鈴放於左手外側；右手穿過身體下方將啞鈴慢速拖到右側再換手，**關鍵：骨盆像釘在天花板上絲毫不左右搖晃**，每側 8–10 下。",
              "【動作 B｜McGill 側棒式】：接續同側手肘撐地做側棒式 25–35 秒（手肘對齊肩膀、髖部前推呈一直線），兩側都完成算 1 組，共 3 組。"
            ],
            commonMistakes: [
              "錯誤：鳥狗式把後腳踢太高導致腰椎塌陷，或啞鈴拖拉時屁股跟著大幅左右翻轉 → 修正：後腳只蹬到與背水平；平板拖拉雙腳站寬一點並放慢速度。",
              "錯誤：側棒式臀部往後翹或往下垂 → 修正：夾緊臀肌把髖部往前推平。"
            ],
            loadAdjustment:
              "前 2 週先用「McGill 鳥狗式（頂點停 2 秒）＋側棒式 25 秒」建立零代償抗旋轉控制；輕鬆達標後，將動作 A 升級為「高平板 6kg 啞鈴橫向拖拉」，側棒式逐步拉長至 40 秒。",
            videos: makeVideos(
              "骨盆歪斜 核心 呼吸",
              "核心力線 鳥狗式 側棒式",
              "Squat University McGill Big 3 plank dumbbell pull through",
              "搜尋「金剛熊說康復 核心力線」與「Squat University McGill Big 3」",
              [
                {
                  id: "3J1UW-DU0u4",
                  label: "🐻 金剛熊：核心力線收緊",
                  author: "David Miao | 金剛熊說康復",
                  title: "別再死磕卷腹了！壓住大腳趾輕鬆解決肋骨外翻"
                },
                {
                  id: "2_e4I-brfqs",
                  label: "🏆 全球高觀看：最強 3 大核心動作",
                  author: "Squat University",
                  title: "The 3 Best Core Exercises [Do These Every Day]"
                },
                {
                  id: "C89EKtI8a3o",
                  label: "🏆 護腰權威：McGill Big 3 標準示範",
                  author: "Squat University",
                  title: "The McGill Big 3 (HOW TO DO IT CORRECTLY)"
                },
                {
                  id: "Zko5x2SoQmo",
                  label: "🏆 進階示範：高平板啞鈴橫向拖拉",
                  author: "Functional Bodybuilding",
                  title: "Plank DB Pull Through"
                }
              ]
            )
          }
        ],
        cooldown: {
          title: "腿日 B 降壓排酸收操（5 分鐘）",
          duration: "5 分鐘",
          detail: "週一～五 5 天連練圓滿收尾！徹底放鬆臀肌、膕繩肌、小腿與下背，迎接週六高趣味爆發拳擊日。",
          items: [
            { name: "仰臥抱單膝轉體臀部伸展", duration: "各側 35 秒", seconds: 35, cue: "仰躺將一腿屈膝跨過對側，雙肩貼地配合慢吐氣深層放鬆臀大肌與梨狀肌。" },
            { name: "仰臥毛巾輔助膕繩肌伸展", duration: "各側 30 秒", seconds: 30, cue: "毛巾或彈力帶套腳底溫和抬腿伸展大腿後側，膝蓋可微彎 5° 防拉扯坐骨神經。" },
            { name: "扶牆小腿伸展", duration: "各側 25 秒", seconds: 25, cue: "放鬆週五第 2 練提踵後的小腿肌群。" },
            { name: "寬膝嬰兒式慢吐氣重置", duration: "6 次循環（約 90 秒）", seconds: 90, cue: "鼻吸 4 秒同步放開骨盆底肌、嘴慢吐 6–8 秒釋放整週下背與神經張力。" }
          ],
          linkSexualHealth: false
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
            stepTag: "Step 1｜旋轉鏈解鎖",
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
                  label: "🐻 金剛熊：胸椎旋轉測試",
                  author: "David Miao | 金剛熊說康復",
                  title: "干貨測試：一招看懂你的胸椎到底能不能轉得動！"
                },
                {
                  id: "6DP1OIGy8_w",
                  label: "🏆 Squat Univ：足底三點抓地",
                  author: "Squat University",
                  title: "AMAZING Squat Tip (Tripod Foot)"
                }
              ]
            )
          },
          {
            stepTag: "Step 2｜護肩護肘確認",
            name: "彈力帶肩袖外旋 ＋ 空拳握拳沉肩試打",
            duration: "2.5 分鐘",
            tools: "45kg 彈力帶（免門框手持）",
            detail:
              "做 15 下輕阻力彈力帶肩外旋與前鋸肌前推暖開肩關節；接著擺出拳擊警戒架（雙拳輕護腮旁、雙肩下沉），試打 10 下慢速 1-2 直拳確認拳面平直、手肘微彎留 5–10° 煞車不彈響。",
            videos: makeVideos(
              "握拳 肩袖",
              "握拳關鍵 肩袖外旋",
              "boxing shoulder warmup rotator cuff",
              "搜尋「金剛熊說康復 握拳關鍵」",
              [
                {
                  id: "xrzgUDNf9YY",
                  label: "🐻 金剛熊：正確握拳要領",
                  author: "David Miao | 金剛熊說康復",
                  title: "握拳關鍵？你做對了嗎？"
                },
                {
                  id: "-NA8lUy5_Qc",
                  label: "🏆 肩袖強化旗艦暖身",
                  author: "Jeremy Ethier",
                  title: "The Best Rotator Cuff Strengthening Routine (BULLETPROOF YOUR SHOULDERS)"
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
          title: "週六拳擊後黃金排酸整合｜10 分鐘髖骨盆專項 ＋ 10 分鐘滾筒全身釋放",
          duration: "20 分鐘",
          detail: "趁拳擊後全身體溫與血流量最高的黃金窗口，立刻完成每週第 3 次「10 分鐘髖骨盆彈性活化」再用滾筒／花生球徹底排酸。",
          items: [
            { name: "每週第 3 次：10 分鐘髖骨盆彈性活化", duration: "10 分鐘", seconds: 600, cue: "點擊下方按鈕進入專區，依序完成骨盆時鐘臀橋＋青蛙式開髖＋半跪髖屈肌伸展。" },
            { name: "花生球胸椎 ＋ 滾筒闊背肌釋放", duration: "4 分鐘", seconds: 240, cue: "卸除週一～五上肢推拉與週六出拳累積的胸背筋膜張力。" },
            { name: "滾筒股四頭 ＋ 單球臀中肌＋小腿放鬆", duration: "6 分鐘", seconds: 360, cue: "慢速滾壓配合長吐氣，讓週日休息日進入深度恢復狀態。" }
          ],
          linkSexualHealth: true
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
                  id: "J087EbCaAws",
                  label: "🐻 金剛熊：呼吸訓練與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "呼吸訓練與盆底肌"
                },
                {
                  id: "GRXxc0MMOJM",
                  label: "🐻 金剛熊：盆底肌上提動作",
                  author: "David Miao | 金剛熊說康復",
                  title: "上提盆底肌，就只需要一個訓練動作！"
                },
                {
                  id: "aU86wIpmgz0",
                  label: "🏆 中文高觀看：物理治療師呼吸基本功",
                  author: "啾c物理治療師",
                  title: "所有運動的基礎！呼吸法如何穩定核心、改善腰痛，治療師教你呼吸基本功"
                },
                {
                  id: "EXr2mM-diEI",
                  label: "🏆 全球高觀看：一招改善肋骨外翻呼吸",
                  author: "Conor Harris",
                  title: "Fix Rib Flare In 1 Exercise (fast results)"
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
                  id: "YCNOLKrWNqU",
                  label: "🐻 金剛熊：為何不能盲目提肛",
                  author: "David Miao | 金剛熊說康復",
                  title: "天天提肛越練越鬆？盲目練凱格爾，小心漏尿又下垂！"
                },
                {
                  id: "iGnr6CNakvc",
                  label: "🐻 金剛熊：90% 的人都在錯誤呼吸？",
                  author: "David Miao | 金剛熊說康復",
                  title: "90%的人都在錯誤呼吸？"
                },
                {
                  id: "J087EbCaAws",
                  label: "🐻 金剛熊：呼吸訓練與盆底肌",
                  author: "David Miao | 金剛熊說康復",
                  title: "呼吸訓練與盆底肌"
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
                  label: "🐻 金剛熊：凱格爾雙向彈性",
                  author: "David Miao | 金剛熊說康復",
                  title: "天天提肛越練越鬆？盲目練凱格爾，小心漏尿又下垂！"
                },
                {
                  id: "llfAgrJxUf8",
                  label: "🏆 全球高觀看：男性凱格爾教學",
                  author: "WORKOUT",
                  title: "Kegel Exercises For Men (Pelvic Floor Exercises)"
                },
                {
                  id: "vRquyq3WmNQ",
                  label: "🏆 醫學示範：新加坡中央醫院男性凱格爾",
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
                  id: "16RklZAgGmc",
                  label: "🐻 金剛熊：改善骨盆前傾調整",
                  author: "David Miao | 金剛熊說康復",
                  title: "有骨盆前傾的朋友，可以試一下這個動作"
                },
                {
                  id: "PAQcY5AAaN0",
                  label: "🐻 金剛熊：臀部發力整合",
                  author: "David Miao | 金剛熊說康復",
                  title: "一分鐘教你把臀部上方練得飽滿"
                },
                {
                  id: "rsxKcJVTtUw",
                  label: "🏆 全球高觀看：McGill 博士喚醒臀肌",
                  author: "Jeremy Ethier",
                  title: "How To Awaken Your Glutes (DO THESE EVERYDAY!) ft. Dr. Stuart McGill"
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
                  id: "16RklZAgGmc",
                  label: "🐻 金剛熊：骨盆前傾調整",
                  author: "David Miao | 金剛熊說康復",
                  title: "有骨盆前傾的朋友，可以試一下這個動作"
                },
                {
                  id: "jj2AAH6jbHk",
                  label: "🏆 全球高觀看：12 分鐘開髖活動度",
                  author: "Tom Merrick",
                  title: "12 Minute Hip Mobility Routine (FOLLOW ALONG)"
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
                  id: "16RklZAgGmc",
                  label: "🐻 金剛熊：改善骨盆前傾",
                  author: "David Miao | 金剛熊說康復",
                  title: "有骨盆前傾的朋友，可以試一下這個動作"
                },
                {
                  id: "2NZMaI-HeNU",
                  label: "🏆 全球最高觀看：每日 10 分鐘改善骨盆前傾",
                  author: "Jeremy Ethier",
                  title: "Fix \"Anterior Pelvic Tilt\" in 10 Minutes/Day (Daily Exercise Routine)"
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

    eyeCare: {
      badge: "700 度高近視防護 × 眼科實證（獨立施作）",
      title: "睡前躺床護眼放鬆與眼表保養系統",
      overview:
        "專為「上班長時間盯螢幕 ＋ 700 度高度近視（無青光眼／無晨起乾眼刺痛／無過敏揉眼／未做近視雷射）」設計的獨立睡前儀式。嚴格遵循 TFOS Lifestyle (2023)、AAO、PubMed 隨機臨床試驗與台灣各大醫學中心眼科衛教：100% 零壓眼球、100% 禁止劇烈轉眼操，以極低摩擦阻力讓您每天在床上閉眼跟著柔音引導即可長期執行。",
      profileRules: [
        {
          icon: "🚫",
          title: "0% 直接壓迫眼球",
          detail: "700 度高度近視眼軸較長、周邊視網膜較薄。手指全程只碰「硬骨頭邊緣」，絕對不按眼窩軟組織，亦禁用氣壓／震動眼部按摩器與筋膜槍。"
        },
        {
          icon: "🛑",
          title: "0% 劇烈轉眼／米字操",
          detail: "AAO 與台灣衛福部國健署明確證實轉眼操無法改善度數，反而會讓玻璃體拉扯高度近視者的脆弱視網膜，增加裂孔與剝離風險。"
        },
        {
          icon: "🏋️",
          title: "重訓呼吸同步護眼",
          detail: "您週一～五 PPLUL 原本堅守的「不長時間憋氣悶漲、平順換氣」金剛熊原則，同時能避免重訓時瞬間眼壓飆升，一舉兩得保護視網膜微血管！"
        },
        {
          icon: "🩺",
          title: "每年 1 次散瞳檢查",
          detail: "700 度屬高度近視族群，即便目前毫無不適，仍建議每年固定至眼科做一次「散瞳眼底檢查」，提早確認周邊視網膜健康。"
        }
      ],
      modes: [
        {
          id: "hands-only",
          shortLabel: "✋ 純雙手版（約 6 分鐘）",
          badge: "無工具・今晚立刻開跑",
          name: "模式 A｜純雙手無工具護眼放鬆（過渡主力）",
          durationText: "約 5.5–6 分鐘",
          summary:
            "完全不需任何器材，仰躺床上洗淨雙手即可施作！透過眼眶硬骨筋膜釋放、枕下肌群重力解鎖、中空溫熱掌心隔光（Palming）與 Korb/Kim 完整眨眼操，安全卸除整天螢幕眼脹與眼–頸高張。",
          steps: [
            {
              id: "eye-hands-rim",
              phaseTag: "Step 1｜眼眶硬骨釋放",
              name: "眼眶硬骨「五點順行」慢吐輕壓",
              durationLabel: "70 秒（每點 14 秒）",
              seconds: 70,
              subCues: [
                { sec: 14, label: "① 攢竹（眉頭內側硬骨凹）", cue: "無名指腹輕貼眉頭硬骨凹，3–4/10 微痠力道，鼻吸 4s、慢吐 6s，絕不滑進眼窩。" },
                { sec: 14, label: "② 魚腰（眉毛中點下硬骨緣）", cue: "指腹移至眉中正下硬骨緣輕壓停留，吐氣時讓眉心與額頭張力融進枕頭。" },
                { sec: 14, label: "③ 絲竹空（眉尾外側硬骨凹）", cue: "輕觸眉尾外端骨凹做極慢微幅畫圈或定點靜壓，雙肩下沉不聳肩。" },
                { sec: 14, label: "④ 太陽穴（外眼角後顳骨凹）", cue: "移至眉尾與外眼角外一橫指凹陷處，鬆開白天緊咬與盯螢幕的顳肌張力。" },
                { sec: 14, label: "⑤ 四白（下眼眶骨下 1 公分顴骨）", cue: "落在瞳孔正下方、下眼眶硬骨再往下 1 公分的顴骨硬緣，100% 避開下眼皮！" }
              ],
              guide:
                "仰躺閉眼，用最柔和的「無名指或中指指腹」依序輕按五處骨骼邊緣：攢竹 → 魚腰 → 絲竹空 → 太陽穴 → 四白。力道僅 3–4/10 分（微痠脹無刺痛），每點配 1 次深慢吐氣。",
              safetyNote: "品質閘門：全程只碰「硬骨頭」，手指絕不按進眼窩軟組織；感覺到眼球有壓迫感代表位置太靠內，立刻外移回骨緣。",
              evidence: "B 級實證（Li & Kang et al., 2015 PLoS ONE 190 人 RCT；台灣眼科衛教）：短期緩解視覺調節滯後與眼周肌筋膜緊繃。"
            },
            {
              id: "eye-hands-suboccipital",
              phaseTag: "Step 2｜眼–頸反射解鎖",
              name: "枕下肌群仰躺重力減壓",
              durationLabel: "60 秒（4–5 次慢呼吸）",
              seconds: 60,
              guide:
                "維持仰躺，雙手四指指腹併攏輕墊於「後腦勺頭骨（枕骨）最下緣與脖子交界的凹溝處」。雙手不必用力摳，單純讓頭顱自然重量微沉於指腹，做極微幅 1–2 公分「輕點頭收下巴」，配 4 秒吸／6 秒慢吐氣。",
              safetyNote: "品質閘門：動作幅度極小、絕不劇烈甩頭或仰頭；感受後腦勺與眼球深處的緊繃隨吐氣一起放掉。",
              evidence: "B 級實證（PubMed 頸眼反射 COR 與張力型頭痛 RCT 系統性回顧）：切斷視覺調節壓力導致的上頸高張與眼脹頭痛閉環。"
            },
            {
              id: "eye-hands-palming",
              phaseTag: "Step 3｜中空隔光減壓",
              name: "溫熱掌心「中空覆眼隔光（Palming）」× 慢呼吸",
              durationLabel: "120 秒（2 分鐘）",
              seconds: 120,
              guide:
                "雙手快速摩擦 10 秒至掌心微溫，手掌微拱成「中空碗狀」輕覆雙眼上方：掌根靠在顴骨、指尖輕貼額頭，確認「掌心與眼皮完全懸空 0 接觸」。在全暗微溫環境中放空視覺皮質，做 10–12 次「鼻吸 4 秒、慢吐 6 秒」。",
              safetyNote: "品質閘門：手肘可墊在胸口兩側或枕頭旁避免手臂懸空痠累；700 度近視務必保持掌心「中空懸浮」，絕不把掌重壓在眼球上。",
              evidence: "C 級溫和實證＋副交感放鬆：隔絕視覺與光線刺激、卸除睫狀肌持續對焦負荷；待入手 40–42°C 中空 USB 眼罩後可無痛升級為 A 級恆溫熱敷。"
            },
            {
              id: "eye-hands-blink",
              phaseTag: "Step 4｜安全生理排油",
              name: "Korb / Kim 溫和完整眨眼操",
              durationLabel: "48 秒（8 次循環）",
              seconds: 48,
              blinkCycles: 8,
              guide:
                "放下雙手，跟著柔音節奏執行 8 次循環：① 輕柔完全閉眼（確認上下眼瞼密合）停 2 秒 → ② 溫和微擠閉眼皮（僅 2–3/10 柔力，像輕夾一張薄紙）停 2 秒 → ③ 自然放鬆微張或輕鬆閉眼休息 2 秒。",
              safetyNote: "品質閘門：只用眼皮本身柔力閉合，額頭、眉頭、臉頰與牙關全程保持 100% 鬆軟不皺眉！",
              evidence: "A 級強實證（Kim, Muntz, Craig 2021 CLAE 臨床試驗／Dr. Korb 理論）：4 週將不完全眨眼率從 ~54% 降至 34%，顯著延長淚膜穩定時間並預防瞼板腺堵塞。"
            }
          ]
        },
        {
          id: "usb-mask",
          shortLabel: "🔥 USB 恆溫眼罩版（約 12 分鐘）",
          badge: "A 級強實證・長期主力",
          name: "模式 B｜40–42°C 中空 USB 恆溫眼罩主力版",
          durationText: "約 12 分鐘",
          summary:
            "入手「無氣壓、無震動、3D 中空零壓眼球、40–42°C 定時斷電 USB 熱敷眼罩」後的終極長期主力！內眼瞼達 40–41.5°C 融化硬化瞼脂（A 級實證），同時拉高副交感 HF-HRV 加速入睡並物理阻斷睡前滑手機。",
          steps: [
            {
              id: "eye-usb-rim",
              phaseTag: "Step 1｜眼眶硬骨釋放",
              name: "眼眶硬骨「五點順行」慢吐輕壓",
              durationLabel: "70 秒（每點 14 秒）",
              seconds: 70,
              subCues: [
                { sec: 14, label: "① 攢竹（眉頭內側硬骨凹）", cue: "無名指腹輕貼眉頭硬骨凹，3–4/10 微痠力道，鼻吸 4s、慢吐 6s，絕不滑進眼窩。" },
                { sec: 14, label: "② 魚腰（眉毛中點下硬骨緣）", cue: "指腹移至眉中正下硬骨緣輕壓停留，吐氣時讓眉心與額頭張力融進枕頭。" },
                { sec: 14, label: "③ 絲竹空（眉尾外側硬骨凹）", cue: "輕觸眉尾外端骨凹做極慢微幅畫圈或定點靜壓，雙肩下沉不聳肩。" },
                { sec: 14, label: "④ 太陽穴（外眼角後顳骨凹）", cue: "移至眉尾與外眼角外一橫指凹陷處，鬆開白天緊咬與盯螢幕的顳肌張力。" },
                { sec: 14, label: "⑤ 四白（下眼眶骨下 1 公分顴骨）", cue: "落在瞳孔正下方、下眼眶硬骨再往下 1 公分的顴骨硬緣，100% 避開下眼皮！" }
              ],
              guide:
                "仰躺閉眼，指腹沿眼眶硬骨依序輕壓五點（攢竹→魚腰→絲竹空→太陽穴→四白），力道 3–4/10 分，每點配 1 次 4s 吸／6s 吐慢呼吸。",
              safetyNote: "品質閘門：全程嚴格停留在硬骨頭邊緣，絕不碰觸眼窩軟組織與眼球。",
              evidence: "B 級實證（Li & Kang et al., 2015 PLoS ONE）：預先放鬆眼周額肌與顳肌筋膜張力。"
            },
            {
              id: "eye-usb-suboccipital",
              phaseTag: "Step 2｜眼–頸反射解鎖",
              name: "枕下肌群仰躺重力減壓",
              durationLabel: "60 秒（4–5 次慢呼吸）",
              seconds: 60,
              guide:
                "仰躺四指輕墊後腦勺枕骨下緣凹溝，完全借頭顱重量微沉並做極微幅 1–2 公分收下巴點頭，配合 4–5 次慢呼吸鬆開上頸高張。",
              safetyNote: "品質閘門：零暴力摳壓、零甩頭，放鬆雙肩沉向床面。",
              evidence: "B 級實證（PubMed 頸眼反射 COR 研究）：阻斷盯螢幕頭前伸造成的後腦與眼眶連動脹痛。"
            },
            {
              id: "eye-usb-heat",
              phaseTag: "Step 3｜A 級核心熱敷＋助眠",
              name: "40–42°C 中空 USB 恆溫眼罩熱敷 × 副交感慢呼吸",
              durationLabel: "10 分鐘（600 秒）",
              seconds: 600,
              guide:
                "戴上設好「40–42°C 檔位、10 分鐘自動斷電」的 3D 中空純發熱眼罩。確認眼球在中空凹槽內完全無壓迫感後，雙手輕放腹部，隨自然慢呼吸（鼻吸 4s、慢吐 6s）放空等待斷電提示。",
              safetyNote: "品質閘門：溫度絕不超過 45°C、務必開啟自動斷電防低溫燙傷；若眼睛處於急性紅腫發炎或過敏期，當晚禁止熱敷！每週清洗一次眼罩外布套。",
              evidence: "A 級強實證（TFOS Lifestyle 2023、Borchman 瞼脂相變、Sim et al. ~78% 症狀改善、Ichiba 2024/2025 J Sleep Res & Uchino 2021 RCT）：前 4 分鐘升溫、後 6 分鐘徹底融化堵塞瞼脂，同步拉高 HF-HRV 促進末梢散熱助眠。"
            },
            {
              id: "eye-usb-blink",
              phaseTag: "Step 4｜摘罩黃金排油窗口",
              name: "熱敷後 Korb / Kim 溫和完整眨眼操",
              durationLabel: "48 秒（8 次循環）",
              seconds: 48,
              blinkCycles: 8,
              guide:
                "眼罩斷電摘下的當下，趁瞼板腺油脂還溫熱呈清澈液態，立刻執行 8 次完整眨眼（輕閉 2s → 溫和微擠閉 2s → 放鬆 2s），用最安全的生理肌肉收縮把剛融化的新鮮油脂均勻鋪上眼表！",
              safetyNote: "品質閘門：700 度近視以「生理眨眼排脂」取代手指揉壓最安全！額頭與下巴全程鬆軟，做完直接關燈仰睡。",
              evidence: "A 級強實證（Kim et al. 2021 CLAE／TFOS DEWS II）：熱敷後黃金窗口執行完整眨眼，顯著提升淚膜油脂層厚度與穩定度。"
            }
          ]
        },
        {
          id: "lazy-backup",
          shortLabel: "😴 加班極累保底版（不斷鏈）",
          badge: "零動手・保住 80% 效益",
          name: "模式 C｜加班爆累保底版（只做 2 步絕不中斷）",
          durationText: "約 2–10 分鐘",
          summary:
            "行為科學鐵律：「永遠不要連續中斷兩天！」如果某天加班晚歸或練腿累癱不想動手指，直接切此模式——純被動遮光／熱敷 ＋ 5 次完整眨眼，30 秒收尾立刻睡覺。",
          steps: [
            {
              id: "eye-lazy-rest",
              phaseTag: "保底 Step 1｜零動手被動放鬆",
              name: "純被動 40°C USB 眼罩熱敷（或 90 秒中空掌心隔光）",
              durationLabel: "90 秒起（戴眼罩則 10 分鐘自動斷電）",
              seconds: 90,
              guide:
                "有恆溫眼罩就直接戴上按 10 分鐘自動斷電閉眼放空；若尚未購入眼罩，直接雙手搓熱拱成中空碗狀隔光靜息 90 秒即可，完全省略所有穴位按壓。",
              safetyNote: "品質閘門：100% 零壓眼球，戴眼罩務必開啟自動斷電避免睡著低溫燙傷。",
              evidence: "降低啟動阻力是 Sim et al. 與 Talens-Estarelles (2023) 證實能長期維持護眼效益的最關鍵變數。"
            },
            {
              id: "eye-lazy-blink",
              phaseTag: "保底 Step 2｜30 秒生理排脂",
              name: "5 次 Korb / Kim 溫和完整眨眼操 → 關燈仰睡",
              durationLabel: "30 秒（5 次循環）",
              seconds: 30,
              blinkCycles: 5,
              guide:
                "執行 5 次「輕閉 2s → 溫和微擠閉 2s → 放鬆 2s」，確認仰睡不壓眼眶，立刻關燈進入 7.5 小時修復睡眠。",
              safetyNote: "品質閘門：柔力 2–3/10、不皺眉、做完絕不再拿手機。",
              evidence: "A 級強實證最小有效劑量（Minimum Effective Dose），維持每日瞼板腺通暢與習慣連續性。"
            }
          ]
        }
      ],
      buyingChecklist: [
        {
          id: "buy-no-pressure",
          title: "1. 純發熱、0 氣壓、0 震動馬達",
          detail: "700 度高近視絕對避開「氣囊按壓、太陽穴夾壓、高頻震動」的電動按摩眼罩，只買單純發熱款。"
        },
        {
          id: "buy-3d-hollow",
          title: "2. 3D 中空立體眼窩凹槽（零壓眼球）",
          detail: "眼眶周圍有柔軟海綿支撐在眼眶骨上，中間挖空留出眼球與睫毛空間，躺著戴也不壓迫角膜與眼球。"
        },
        {
          id: "buy-temp-4042",
          title: "3. 明確具 40–42°C 恆溫檔位（上限 ≤45°C）",
          detail: "臨床瞼脂融點需內眼瞼 40–41.5°C；避開無法控溫或動輒飆破 50°C 的廉價發熱片。"
        },
        {
          id: "buy-auto-off",
          title: "4. 具備 10–15 分鐘自動斷電定時功能",
          detail: "睡前極易太舒服直接睡著，自動斷電能徹底杜絕「低溫燙傷」並讓你無須記掛關機。"
        },
        {
          id: "buy-washable",
          title: "5. 外罩可拆洗（親膚蠶絲／純棉透氣布）",
          detail: "眼周皮脂容易滋生細菌與塵蟎，每週能輕鬆拆洗布套才能長期安心天天用，預防針眼與眼瞼炎。"
        }
      ],
      upstreamAndSleep: [
        {
          title: "💻 白天設定①：螢幕頂緣低於視線 2–3cm",
          detail: "讓視線自然微俯視 10°–15°，上眼皮自然多蓋住部分角膜、直接大幅減少淚液蒸發，同時減少抬頭仰看螢幕造成的枕下肌緊繃（一次調好終身受益）。"
        },
        {
          title: "💧 白天設定②：喝水＝3 下完整眨眼＋望遠 20 秒",
          detail: "不靠惱人鬧鐘！每次拿起水杯喝水或起身離座，順手做 3 下完整眨眼並望向 6 公尺外遠處 20 秒（Talens-Estarelles 2023 證實持續執行才有效）。"
        },
        {
          title: "🌙 睡前防線③：22:30 降光，嚴禁關燈滑手機",
          detail: "暗房瞳孔自然散大易使前房隅角變窄並重創褪黑激素；睡前若需回訊務必開一盞床頭暖光小燈，並切記防藍光眼鏡無實證奇效（Cochrane 2023）。"
        },
        {
          title: "🛏️ 夜間睡姿④：仰睡優先 ＋ 中立枕高 ＋ 避風口",
          detail: "趴睡或側睡壓眼眶會讓眼壓飆升；BMJ 研究亦證實疊過高枕頭使頸屈 20°–35° 會壓迫頸靜脈影響眼部回流；冷氣與電扇風口務必避開臉部。"
        }
      ],
      medicalNote:
        "⚠️ 700 度高度近視眼科醫療紅線：若出現「眼前突然大量新飛蚊或黑點、閉眼或暗處閃電狀閃光、視野出現黑幕缺損、暗處後單眼劇烈脹痛伴頭痛噁心或看燈有彩虹圈（虹視）、或眼睛急性紅腫熱痛發炎」，請立刻停止一切熱敷與眼周按壓並儘速至眼科（必要時急診／散瞳眼底檢查）評估；平時無症狀亦建議每年定期散瞳檢查一次。"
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
