window.LingoFlowData = {
  languages: [
    {
      id: "ja",
      name: "日本語",
      flag: "🇯🇵",
      speechLang: "ja-JP",
      subtitle: "從五十音到商務敬語的 5 級實戰路線",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "Pre-A1",
          desc: "打好發音與問候基礎，掌握日常高頻生存單字與「〜は〜です」基本句型。",
          lessons: [
            {
              id: "ja-1-1",
              title: "基礎問候與自我介紹",
              focus: ["基礎發音", "禮貌句型"],
              grammar: {
                title: "「A は B です」(A 是 B)",
                note: "「は」作助詞時讀作 wa。句尾加上「です」表示禮貌肯定；加上「か」即變成疑問句。"
              },
              vocab: [
                { id: "ja-v1", word: "おはようございます", phonetic: "Ohayō gozaimasu", meaning: "早安（禮貌）", usage: "早上見面、職場打招呼必用" },
                { id: "ja-v2", word: "ありがとうございます", phonetic: "Arigatō gozaimasu", meaning: "非常感謝", usage: "任何場合通用致謝" },
                { id: "ja-v3", word: "すみません", phonetic: "Sumimasen", meaning: "不好意思 / 請問", usage: "道歉、叫店員、問路萬用詞" },
                { id: "ja-v4", word: "わたしは〜です", phonetic: "Watashi wa ~ desu", meaning: "我是〜", usage: "自我介紹基本結構" }
              ],
              dialogue: [
                { speaker: "店員", native: "いらっしゃいませ！", phonetic: "Irasshaimase!", zh: "歡迎光臨！" },
                { speaker: "你", native: "すみません、メニューをお願いします。", phonetic: "Sumimasen, menyū o onegaishimasu.", zh: "不好意思，請給我菜單。" }
              ],
              quiz: [
                { q: "在餐廳想叫店員過來，最自然禮貌的說法是？", options: ["すみません", "おはようございます", "さようなら"], answer: 0 },
                { q: "「我是陳小明」的正確日文結構是？", options: ["わたしは陳小明です", "わたしを陳小明か", "陳小明はわたし"], answer: 0 }
              ]
            },
            {
              id: "ja-1-2",
              title: "數字、價格與基本指示詞",
              focus: ["基礎數字", "購物必備"],
              grammar: {
                title: "「これ / それ / あれ」(這個 / 那個 / 遠處那個)",
                note: "指代物件時用「これ」(離自己近)、「それ」(離對方近)。問價錢用「いくらですか」。"
              },
              vocab: [
                { id: "ja-v5", word: "これ", phonetic: "Kore", meaning: "這個", usage: "指著面前的商品或餐點" },
                { id: "ja-v6", word: "いくらですか", phonetic: "Ikura desu ka", meaning: "多少錢？", usage: "購物詢價核心句" },
                { id: "ja-v7", word: "ひとつ", phonetic: "Hitotsu", meaning: "一個", usage: "點餐常用通用量詞（1個）" },
                { id: "ja-v8", word: "ふたつ", phonetic: "Futatsu", meaning: "兩個", usage: "點餐常用通用量詞（2個）" }
              ],
              dialogue: [
                { speaker: "你", native: "すみません、これはいくらですか。", phonetic: "Sumimasen, kore wa ikura desu ka.", zh: "不好意思，這個多少錢？" },
                { speaker: "店員", native: "せんごひゃくえんです。", phonetic: "Sen-gohyaku-en desu.", zh: "1,500 日圓。" }
              ],
              quiz: [
                { q: "想指著眼前麵包問「這個多少錢？」，應說：", options: ["これはいくらですか", "これひとつください", "ありがとうございます"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A1",
          desc: "應付日本旅遊與生活高頻場景：餐廳點餐、問路搭車、便利店結帳。",
          lessons: [
            {
              id: "ja-2-1",
              title: "餐廳點餐與飲食禁忌",
              focus: ["實用情境", "動詞ます形"],
              grammar: {
                title: "「〜をください」(請給我〜)",
                note: "「名詞 + を + ください」是點餐與買東西最實用的請求句型。"
              },
              vocab: [
                { id: "ja-v9", word: "おすすめは何ですか", phonetic: "Osusume wa nan desu ka", meaning: "推薦什麼呢？", usage: "請店員推薦招牌菜" },
                { id: "ja-v10", word: "お水", phonetic: "Omizu", meaning: "水（敬語前綴お）", usage: "餐廳要冰水常用" },
                { id: "ja-v11", word: "お会計お願いします", phonetic: "Okaikei onegaishimasu", meaning: "麻煩結帳", usage: "用餐完畢呼叫買單" }
              ],
              dialogue: [
                { speaker: "你", native: "おすすめは何ですか。", phonetic: "Osusume wa nan desu ka.", zh: "請問推薦什麼？" },
                { speaker: "店員", native: "ラーメンが人気ですよ。", phonetic: "Rāmen ga ninki desu yo.", zh: "拉麵很受歡迎喔。" },
                { speaker: "你", native: "じゃ、ラーメンをひとつください。", phonetic: "Ja, rāmen o hitotsu kudasai.", zh: "那請給我一碗拉麵。" }
              ],
              quiz: [
                { q: "吃完飯想請店員結帳，應該說：", options: ["お会計お願いします", "おすすめは何ですか", "いらっしゃいませ"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "A2",
          desc: "學習過去式、て形連接與時間表達，能自然聊日常行程與偏好。",
          lessons: [
            {
              id: "ja-3-1",
              title: "週末計畫與交通轉乘",
              focus: ["て形連接", "日常對話"],
              grammar: {
                title: "「〜てから、〜ます」(做完〜之後，再〜)",
                note: "動詞て形加上「から」可串聯兩個動作的先後順序，讓表達更流暢。"
              },
              vocab: [
                { id: "ja-v12", word: "乗り換えます", phonetic: "Norikaemasu", meaning: "轉乘（電車/巴士）", usage: "問路或看路線圖必備" },
                { id: "ja-v13", word: "予約しました", phonetic: "Yoyaku shimashita", meaning: "已經預約了", usage: "餐廳、診所或飯店報到" },
                { id: "ja-v14", word: "まっすぐ", phonetic: "Massugu", meaning: "直走", usage: "問路聽懂方向關鍵字" }
              ],
              dialogue: [
                { speaker: "你", native: "渋谷駅で乗り換えてから、新宿へ行きます。", phonetic: "Shibuya-eki de norikaete kara, Shinjuku e ikimasu.", zh: "在澀谷站轉車後，再去新宿。" },
                { speaker: "朋友", native: "わかりました。気をつけてね。", phonetic: "Wakarimashita. Ki o tsukete ne.", zh: "知道了，路上小心喔。" }
              ],
              quiz: [
                { q: "「我已經預約了」的日文過去式是：", options: ["予約しました", "予約します", "乗り換えます"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B1",
          desc: "掌握意見表達、理由說明與初步敬語，應對日本職場與深度交流。",
          lessons: [
            {
              id: "ja-4-1",
              title: "會議表達意見與委婉拒絕",
              focus: ["理由句型", "職場實用"],
              grammar: {
                title: "「〜と思います」(我覺得〜) 與「ちょっと…」",
                note: "日語中直接說「いいえ」較生硬，常用「すみませんが、ちょっと…」委婉表示困難或拒絕。"
              },
              vocab: [
                { id: "ja-v15", word: "確認いたします", phonetic: "Kakunin itashimasu", meaning: "我來確認一下（謙讓語）", usage: "職場回覆主管或客戶" },
                { id: "ja-v16", word: "賛成です", phonetic: "Sansei desu", meaning: "我贊成", usage: "會議表態支持提案" },
                { id: "ja-v17", word: "検討します", phonetic: "Kentō shimasu", meaning: "會再研議考慮", usage: "商務場合常見緩衝回應" }
              ],
              dialogue: [
                { speaker: "同事", native: "来週のスケジュール、これでよろしいでしょうか。", phonetic: "Raishū no sukejūru, kore de yoroshii deshō ka.", zh: "下週的時程這樣可以嗎？" },
                { speaker: "你", native: "はい、いい案だと思います。すぐ確認いたします。", phonetic: "Hai, ii an da to omoimasu. Sugu kakunin itashimasu.", zh: "是的，我覺得是不錯的方案，我馬上確認。" }
              ],
              quiz: [
                { q: "對客戶或上司說「我馬上確認」，最得體的謙讓語是？", options: ["確認いたします", "予約しました", "まっすぐです"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "B2+",
          desc: "熟練商務談判、地道慣用語與新聞時事討論，接近母語者的自然語感。",
          lessons: [
            {
              id: "ja-5-1",
              title: "商務談判與雙贏提案",
              focus: ["高階敬語", "談判技巧"],
              grammar: {
                title: "「〜ていただけないでしょうか」(能否請您〜呢？)",
                note: "比「〜てください」禮貌許多，適合高風險商務請求或條件協商。"
              },
              vocab: [
                { id: "ja-v18", word: "前向きに", phonetic: "Maemuki ni", meaning: "積極正向地", usage: "「前向きに検討します」表示高度意願" },
                { id: "ja-v19", word: "折り合いをつける", phonetic: "Oriai o tsukeru", meaning: "達成妥協 / 折衷共識", usage: "談判與協商常用慣用語" },
                { id: "ja-v20", word: "恐れ入りますが", phonetic: "Osoreirimasu ga", meaning: "非常抱歉冒昧請教…", usage: "高階商務開場緩衝語" }
              ],
              dialogue: [
                { speaker: "你", native: "恐れ入りますが、納期を来月末まで延ばしていただけないでしょうか。", phonetic: "Osoreirimasu ga, nōki o raigetsumatsu made nobashite itadakenai deshō ka.", zh: "非常冒昧，不知能否請貴方將交期延至下月底呢？" },
                { speaker: "合作方", native: "承知しました。前向きに検討いたします。", phonetic: "Shōchi shimashita. Maemuki ni kentō itashimasu.", zh: "明白了，我們會積極研議。" }
              ],
              quiz: [
                { q: "「雙方達成折衷共識」的道地日文慣用語是？", options: ["折り合いをつける", "乗り換えます", "お会計お願いします"], answer: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ko",
      name: "한국어",
      flag: "🇰🇷",
      speechLang: "ko-KR",
      subtitle: "韓語發音拼讀到職場實戰 5 階段",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "Pre-A1",
          desc: "認識韓文子母音結構、敬語問候與基本自我介紹。",
          lessons: [
            {
              id: "ko-1-1",
              title: "打招呼與感謝禮儀",
              focus: ["基礎發音", "敬語入門"],
              grammar: {
                title: "「N입니다 / N이에요」",
                note: "「입니다」用於正式自我介紹；「이에요/예요」用於親切日常對話。"
              },
              vocab: [
                { id: "ko-v1", word: "안녕하세요", phonetic: "Annyeonghaseyo", meaning: "你好", usage: "最通用禮貌問候" },
                { id: "ko-v2", word: "감사합니다", phonetic: "Gamsahamnida", meaning: "謝謝", usage: "正式與日常皆適用" },
                { id: "ko-v3", word: "죄송합니다", phonetic: "Joesonghamnida", meaning: "對不起 / 不好意思", usage: "致歉或打擾別人時" }
              ],
              dialogue: [
                { speaker: "你", native: "안녕하세요! 저는 민수입니다.", phonetic: "Annyeonghaseyo! Jeoneun Minsu-imnida.", zh: "你好！我是敏秀。" },
                { speaker: "對方", native: "반갑습니다!", phonetic: "Bangapseumnida!", zh: "很高興認識你！" }
              ],
              quiz: [
                { q: "韓文「謝謝」最通用的禮貌說法是？", options: ["감사합니다", "죄송합니다", "반갑습니다"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A1",
          desc: "咖啡廳點單、問價錢、搭地鐵與首爾街頭購物。",
          lessons: [
            {
              id: "ko-2-1",
              title: "咖啡廳與餐廳點餐",
              focus: ["實用點餐", "請求句型"],
              grammar: {
                title: "「N 주세요」(請給我〜)",
                note: "在名詞後面加上「주세요」即可完成點餐或請求，簡單又萬用。"
              },
              vocab: [
                { id: "ko-v4", word: "아이스 아메리카노", phonetic: "Aiseu Amerikano", meaning: "冰美式咖啡", usage: "韓國國民飲品必學" },
                { id: "ko-v5", word: "얼마예요?", phonetic: "Eolmayeyo?", meaning: "多少錢？", usage: "問價錢核心句" },
                { id: "ko-v6", word: "포장해 주세요", phonetic: "Pojanghae juseyo", meaning: "請幫我外帶", usage: "餐廳或咖啡廳外帶" }
              ],
              dialogue: [
                { speaker: "你", native: "아이스 아메리카노 한 잔 주세요.", phonetic: "Aiseu Amerikano han jan juseyo.", zh: "請給我一杯冰美式咖啡。" },
                { speaker: "店員", native: "매장에서 드시나요, 포장하시나요?", phonetic: "Maejang-eseo deusinayo, pojanghasinayo?", zh: "內用還是外帶呢？" }
              ],
              quiz: [
                { q: "想跟店員說「請幫我外帶」，應說：", options: ["포장해 주세요", "얼마예요?", "안녕하세요"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "A2",
          desc: "掌握過去與未來時態，聊週末行程、興趣與預約。",
          lessons: [
            {
              id: "ko-3-1",
              title: "約會與週末計畫",
              focus: ["未來式 -(으)ㄹ 거예요", "日常聊天"],
              grammar: {
                title: "「-(으)ㄹ 거예요」(打算／將會〜)",
                note: "表達個人計畫或未來發生的事，日常對話頻率極高。"
              },
              vocab: [
                { id: "ko-v7", word: "시간 있어요?", phonetic: "Sigan isseoyo?", meaning: "有時間嗎？", usage: "約朋友見面開場" },
                { id: "ko-v8", word: "예약했어요", phonetic: "Yeyakhaesseoyo", meaning: "已經預約了", usage: "過去式，餐廳/美髮院報到" }
              ],
              dialogue: [
                { speaker: "朋友", native: "이번 주말에 뭐 할 거예요?", phonetic: "Ibeon jumare mwo hal geoyeyo?", zh: "這週末要做什麼呢？" },
                { speaker: "你", native: "친구하고 영화를 볼 거예요.", phonetic: "Chinguhago yeonghwareul bol geoyeyo.", zh: "要跟朋友去看電影。" }
              ],
              quiz: [
                { q: "問朋友「有時間嗎？」，正確韓文是：", options: ["시간 있어요?", "얼마예요?", "예약했어요"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B1",
          desc: "使用連接詞尾說明原因、表達看法與職場溝通。",
          lessons: [
            {
              id: "ko-4-1",
              title: "職場討論與原因說明",
              focus: ["原因 -기 때문에", "意見表達"],
              grammar: {
                title: "「-는 것 같아요」(我覺得好像〜)",
                note: "韓國人在表達意見時喜歡用較柔和的「-는 것 같아요」，避免過度武斷。"
              },
              vocab: [
                { id: "ko-v9", word: "확인해 볼게요", phonetic: "Hwaginhae bolgeyo", meaning: "我確認看看", usage: "職場回覆同事" },
                { id: "ko-v10", word: "효율적이에요", phonetic: "Hyoyuljeogieyo", meaning: "很有效率", usage: "討論工作流程" }
              ],
              dialogue: [
                { speaker: "你", native: "이 방법이 더 효율적인 것 같아요.", phonetic: "I bangbeobi deo hyoyuljeogin geot gatayo.", zh: "我覺得這個方法好像更有效率。" }
              ],
              quiz: [
                { q: "「我確認看看」的韓文是：", options: ["확인해 볼게요", "포장해 주세요", "감사합니다"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "B2+",
          desc: "高階商務協商、四字熟語與韓媒時事深度討論。",
          lessons: [
            {
              id: "ko-5-1",
              title: "商務簡報與精準協商",
              focus: ["商務敬語", "高階句構"],
              grammar: {
                title: "「-에도 불구하고」(儘管如此〜)",
                note: "用於正式報告或談判中轉折讓步，展現邏輯嚴謹度。"
              },
              vocab: [
                { id: "ko-v11", word: "긍정적으로 검토하다", phonetic: "Geungjeongjeogeuro geomtohada", meaning: "積極正向地研議", usage: "商務合作回覆" },
                { id: "ko-v12", word: "상호 이익", phonetic: "Sangho iik", meaning: "互惠雙贏", usage: "談判與合約詞彙" }
              ],
              dialogue: [
                { speaker: "你", native: "상호 이익을 위해 조건을 다시 조율해 봅시다.", phonetic: "Sangho iigeul wihae jogeoneul dasi joyulhae bopsida.", zh: "為了雙方互惠，我們重新協調一下條件吧。" }
              ],
              quiz: [
                { q: "「互惠雙贏」在韓文商務用語中是：", options: ["상호 이익", "시간 있어요", "아이스 아메리카노"], answer: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "es",
      name: "Español",
      flag: "🇪🇸",
      speechLang: "es-ES",
      subtitle: "西班牙語從零基礎到流利交流 5 級課程",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "Pre-A1",
          desc: "掌握母音清晰發音、陰陽性名詞概念與日常打招呼。",
          lessons: [
            {
              id: "es-1-1",
              title: "熱情問候與自我介紹",
              focus: ["發音規則", "陰陽性基礎"],
              grammar: {
                title: "「Me llamo ~」(我叫〜) 與「Mucho gusto」",
                note: "西班牙語中 ll 讀作類似 y 的音；h 不發音（Hola 讀作 o-la）。"
              },
              vocab: [
                { id: "es-v1", word: "¡Hola! ¿Cómo estás?", phonetic: "O-la, ko-mo es-tas", meaning: "嗨！你好嗎？", usage: "最常見問候" },
                { id: "es-v2", word: "Muchas gracias", phonetic: "Mu-chas gra-sias", meaning: "非常感謝", usage: "通用致謝" },
                { id: "es-v3", word: "Por favor", phonetic: "Por fa-vor", meaning: "請 / 麻煩你", usage: "禮貌請求必加" }
              ],
              dialogue: [
                { speaker: "你", native: "¡Hola! Me llamo Alex. Mucho gusto.", phonetic: "O-la! Me ya-mo Alex. Mu-cho gus-to.", zh: "嗨！我叫 Alex，很高興認識你。" },
                { speaker: "對方", native: "Igualmente, ¿de dónde eres?", phonetic: "I-gual-men-te, de don-de e-res?", zh: "彼此彼此，你從哪裡來的？" }
              ],
              quiz: [
                { q: "西班牙語中「謝謝」怎麼說？", options: ["Muchas gracias", "Por favor", "Mucho gusto"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A1",
          desc: "西班牙與拉美旅遊點餐、問路與住宿溝通。",
          lessons: [
            {
              id: "es-2-1",
              title: "餐廳點餐與結帳",
              focus: ["點餐句型", "實用詞彙"],
              grammar: {
                title: "「Quisiera ~, por favor」(我想要〜，麻煩您)",
                note: "比直接說 Quiero 更禮貌，餐廳點餐或櫃檯詢問都非常好用。"
              },
              vocab: [
                { id: "es-v4", word: "La cuenta, por favor", phonetic: "La kuen-ta, por fa-vor", meaning: "麻煩結帳", usage: "餐廳買單" },
                { id: "es-v5", word: "¿Dónde está el baño?", phonetic: "Don-de es-ta el ba-nyo", meaning: "洗手間在哪裡？", usage: "旅遊高頻句" }
              ],
              dialogue: [
                { speaker: "你", native: "Quisiera un café con leche, por favor.", phonetic: "Ki-sie-ra un ka-fe kon le-che, por fa-vor.", zh: "我想要一杯拿鐵咖啡，謝謝。" }
              ],
              quiz: [
                { q: "在餐廳想結帳，應該說：", options: ["La cuenta, por favor", "Mucho gusto", "¿Cómo estás?"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "A2",
          desc: "區分 Ser 與 Estar，掌握過去式描述旅行與生活經驗。",
          lessons: [
            {
              id: "es-3-1",
              title: "分享旅行與過去經驗",
              focus: ["簡單過去式", "Ser vs Estar"],
              grammar: {
                title: "「Ser (本質/身分)」vs「Estar (狀態/地點)」",
                note: "「Soy de Taiwán」(我是台灣人，身分) vs「Estoy en Madrid」(我在馬德里，地點)。"
              },
              vocab: [
                { id: "es-v6", word: "Fui a Barcelona", phonetic: "Fui a Bar-se-lo-na", meaning: "我去了巴塞隆納", usage: "過去式分享旅遊" }
              ],
              dialogue: [
                { speaker: "朋友", native: "¿Qué hiciste ayer?", phonetic: "Ke i-sis-te a-yer?", zh: "你昨天做了什麼？" },
                { speaker: "你", native: "Fui al museo y comí tapas.", phonetic: "Fui al mu-se-o i ko-mi ta-pas.", zh: "我去了博物館，還吃了西班牙小點。" }
              ],
              quiz: [
                { q: "表達「我在馬德里（位置）」要用哪個動詞？", options: ["Estoy en Madrid", "Soy en Madrid", "Tengo en Madrid"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B1",
          desc: "虛擬式入門、表達建議與職場專案討論。",
          lessons: [
            {
              id: "es-4-1",
              title: "提出建議與希望",
              focus: ["虛擬式入門", "職場溝通"],
              grammar: {
                title: "「Espero que + 虛擬式」(我希望〜)",
                note: "表達願望、建議或主觀情感時，從句需切換為虛擬式 (Subjuntivo)。"
              },
              vocab: [
                { id: "es-v7", word: "En mi opinión", phonetic: "En mi o-pi-nion", meaning: "依我之見", usage: "會議發表看法" }
              ],
              dialogue: [
                { speaker: "你", native: "Espero que podamos terminar el proyecto hoy.", phonetic: "Es-pe-ro ke po-da-mos ter-mi-nar el pro-yek-to oy.", zh: "希望我們今天能完成這個專案。" }
              ],
              quiz: [
                { q: "「依我之見」的西班牙文是：", options: ["En mi opinión", "La cuenta", "Mucho gusto"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "B2+",
          desc: "地道俚語、複雜假設句與跨文化商務談判。",
          lessons: [
            {
              id: "es-5-1",
              title: "高階談判與假設情境",
              focus: ["條件句", "地道慣用語"],
              grammar: {
                title: "「Si + 過去虛擬式, 條件式」(如果當時〜就會〜)",
                note: "用於商務風險評估或假設性條件協商。"
              },
              vocab: [
                { id: "es-v8", word: "Llegar a un acuerdo", phonetic: "Ye-gar a un a-kuer-do", meaning: "達成協議", usage: "談判核心動詞片語" }
              ],
              dialogue: [
                { speaker: "你", native: "Si ajustáramos el presupuesto, podríamos llegar a un acuerdo.", phonetic: "Si a-jus-ta-ra-mos el pre-su-pues-to...", zh: "如果我們調整預算，就能達成協議。" }
              ],
              quiz: [
                { q: "「達成協議」的西班牙語是：", options: ["Llegar a un acuerdo", "Fui al museo", "Por favor"], answer: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "en",
      name: "English",
      flag: "🇬🇧",
      speechLang: "en-US",
      subtitle: "從日常口說到國際職場談判的 5 級實戰英語",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "A1",
          desc: "建立核心日常動詞、自然打招呼與生活高頻句。",
          lessons: [
            {
              id: "en-1-1",
              title: "自然破冰與自我介紹",
              focus: ["基礎句型", "高頻日常"],
              grammar: {
                title: "「I'm + 名字 / 職業」與「Nice to meet you」",
                note: "口語中盡量使用縮寫 (I'm, It's) 會聽起來更自然道地。"
              },
              vocab: [
                { id: "en-v1", word: "How's it going?", phonetic: "/haʊz ɪt ˈɡoʊɪŋ/", meaning: "最近好嗎？", usage: "比教科書 How are you 更自然" },
                { id: "en-v2", word: "Could you repeat that?", phonetic: "/kʊd ju rɪˈpiːt ðæt/", meaning: "可以請你再說一次嗎？", usage: "聽不清楚時的禮貌救星" }
              ],
              dialogue: [
                { speaker: "同事", native: "Hey, how's it going?", phonetic: "/heɪ, haʊz ɪt ˈɡoʊɪŋ/", zh: "嗨，最近好嗎？" },
                { speaker: "你", native: "Pretty good, thanks! How about you?", phonetic: "/ˈprɪti ɡʊd, θæŋks/", zh: "還不錯，謝謝！你呢？" }
              ],
              quiz: [
                { q: "聽不清楚對方說的話時，最禮貌自然的問法是：", options: ["Could you repeat that?", "How's it going?", "Pretty good."], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A2",
          desc: "機場海關、飯店入住、餐廳點餐與購物退換貨。",
          lessons: [
            {
              id: "en-2-1",
              title: "咖啡廳與飯店溝通",
              focus: ["禮貌請求", "旅遊生存"],
              grammar: {
                title: "「Can I get ~ / Could I have ~」",
                note: "點餐時用 Can I get... 或 I'd like... 比 I want... 禮貌得多。"
              },
              vocab: [
                { id: "en-v3", word: "For here or to go?", phonetic: "/fɔːr hɪər ɔːr tə ɡoʊ/", meaning: "內用還是外帶？", usage: "歐美點餐必聽懂問題" },
                { id: "en-v4", word: "Check in", phonetic: "/tʃek ɪn/", meaning: "辦理入住 / 報到", usage: "飯店與機場通用" }
              ],
              dialogue: [
                { speaker: "店員", native: "Is that for here or to go?", phonetic: "/ɪz ðæt fɔːr hɪər ɔːr tə ɡoʊ/", zh: "請問內用還是外帶？" },
                { speaker: "你", native: "To go, please.", phonetic: "/tə ɡoʊ, pliːz/", zh: "外帶，謝謝。" }
              ],
              quiz: [
                { q: "店員問 'For here or to go?'，你想外帶應該回答：", options: ["To go, please.", "Check in, please.", "Could you repeat that?"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "B1",
          desc: "用現在完成式與片語動詞聊經歷、推薦與日常問題排解。",
          lessons: [
            {
              id: "en-3-1",
              title: "分享經驗與約定時間",
              focus: ["片語動詞", "完成式"],
              grammar: {
                title: "「Have you ever + P.P.」(你曾經〜過嗎？)",
                note: "聊天找共同話題的神器，回答可用 Yes, I have / Not yet."
              },
              vocab: [
                { id: "en-v5", word: "Follow up", phonetic: "/ˈfɒloʊ ʌp/", meaning: "跟進 / 後續追蹤", usage: "生活與職場極高頻片語" }
              ],
              dialogue: [
                { speaker: "你", native: "I'll follow up with you tomorrow morning.", phonetic: "/aɪl ˈfɒloʊ ʌp wɪð ju təˈmɒroʊ/", zh: "我明天早上再跟你跟進。" }
              ],
              quiz: [
                { q: "「後續跟進」常用的英文片語動詞是：", options: ["Follow up", "Check in", "To go"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B2",
          desc: "跨國會議主持、清楚反駁觀點與專業 Email 寫作。",
          lessons: [
            {
              id: "en-4-1",
              title: "會議表態與建設性反對",
              focus: ["職場會議", "委婉語氣"],
              grammar: {
                title: "「I see your point, however...」",
                note: "先肯定對方論點再提出不同看法，是英文專業溝通的黃金結構。"
              },
              vocab: [
                { id: "en-v6", word: "On the same page", phonetic: "/ɒn ðə seɪm peɪdʒ/", meaning: "達成共識 / 認知一致", usage: "團隊對齊目標必用" }
              ],
              dialogue: [
                { speaker: "你", native: "Let's make sure we're all on the same page before we launch.", phonetic: "/lets meɪk ʃʊər wiːr ɔːl ɒn ðə seɪm peɪdʒ/", zh: "上線前我們先確認大家都有共識。" }
              ],
              quiz: [
                { q: "想表達「確保大家認知一致／有共識」，最道地的片語是：", options: ["On the same page", "For here or to go", "Check in"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "C1+",
          desc: "高階商業談判、修辭說服力與母語級慣用語。",
          lessons: [
            {
              id: "en-5-1",
              title: "策略談判與價值交換",
              focus: ["談判修辭", "高階慣用語"],
              grammar: {
                title: "「Provided that ~ / In the event that ~」",
                note: "在合約或高階談判中精準設定前提條件。"
              },
              vocab: [
                { id: "en-v7", word: "Meet halfway", phonetic: "/miːt ˈhæfweɪ/", meaning: "各讓一步 / 折衷", usage: "商業談判必備慣用語" }
              ],
              dialogue: [
                { speaker: "你", native: "We're willing to meet you halfway provided that we lock in a two-year term.", phonetic: "/wiːr ˈwɪlɪŋ tə miːt ju ˈhæfweɪ/", zh: "只要能簽訂兩年合約，我們願意各讓一步。" }
              ],
              quiz: [
                { q: "談判時說「各讓一步、折衷妥協」，可用哪個片語？", options: ["Meet halfway", "Follow up", "How's it going"], answer: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "la",
      name: "Latina",
      flag: "🏛️",
      speechLang: "it-IT",
      subtitle: "從古典發音、格位變化到哲學與修辭經典的 5 級拉丁文路線",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "Pre-A1",
          desc: "掌握古典/教會拉丁發音、基本問候與不規則動詞「esse」(是) 的現在式。",
          lessons: [
            {
              id: "la-1-1",
              title: "羅馬問候與自我介紹",
              focus: ["基礎發音", "Sum 動詞"],
              grammar: {
                title: "「Sum / Es / Est」(我是 / 你是 / 他是)",
                note: "拉丁文動詞字尾已包含人稱，因此主詞代名詞 ego (我) 常可省略。例如「Sum Marcus」即「我是馬可」。"
              },
              vocab: [
                { id: "la-v1", word: "Salvē!", phonetic: "Sal-wē (單數) / Salvēte (複數)", meaning: "你好！ / 願你健康！", usage: "最經典的拉丁文日常問候" },
                { id: "la-v2", word: "Valē!", phonetic: "Wa-lē", meaning: "再見！ / 保重！", usage: "道別或書信結尾常用" },
                { id: "la-v3", word: "Grātiās tibi agō", phonetic: "Grā-ti-ās ti-bi a-gō", meaning: "非常感謝你", usage: "正式且道地的致謝表達" },
                { id: "la-v4", word: "Mihi nōmen est ~", phonetic: "Mi-hi nō-men est ~", meaning: "我的名字是〜", usage: "自我介紹核心句型" }
              ],
              dialogue: [
                { speaker: "Marcus", native: "Salvē! Quid agis?", phonetic: "Sal-wē! Kwid a-gis?", zh: "你好！最近怎麼樣？" },
                { speaker: "Livia", native: "Bene, grātiās tibi agō. Et tū?", phonetic: "Be-ne, grā-ti-ās ti-bi a-gō. Et tū?", zh: "很好，謝謝你。你呢？" }
              ],
              quiz: [
                { q: "在拉丁文中，對一位朋友說「你好」應使用哪個詞？", options: ["Salvē!", "Valē!", "Bene!"], answer: 0 },
                { q: "「我的名字是 Livia」最自然的拉丁文表達是？", options: ["Mihi nōmen est Livia", "Valē Livia", "Grātiās Livia"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A1",
          desc: "認識名詞第一、二變格法（主格與受格）及羅馬市集購物用語。",
          lessons: [
            {
              id: "la-2-1",
              title: "市集問價與主格／受格入門",
              focus: ["格位變化", "實用購物"],
              grammar: {
                title: "「主格 (-a / -us)」vs「受格 (-am / -um)」",
                note: "拉丁文靠名詞字尾分辨主詞與受詞：「Pānem volō」(我想要麵包)，pānem 是受格，動詞 volō 常放句尾。"
              },
              vocab: [
                { id: "la-v5", word: "Quantum cōnstat?", phonetic: "Kwan-tum kōns-tat?", meaning: "這個多少錢？", usage: "市集詢價核心句" },
                { id: "la-v6", word: "Aquam, quaesō", phonetic: "A-kwam, kwai-sō", meaning: "請給我水", usage: "quaesō 相當於「麻煩請 / please」" },
                { id: "la-v7", word: "Pānis et vīnum", phonetic: "Pā-nis et wī-num", meaning: "麵包與葡萄酒", usage: "古羅馬餐桌基本飲食" }
              ],
              dialogue: [
                { speaker: "買家", native: "Salvē! Quantum cōnstat hic pānis?", phonetic: "Sal-wē! Kwan-tum kōns-tat hik pā-nis?", zh: "你好！這個麵包多少錢？" },
                { speaker: "攤販", native: "Ūnum dēnārium cōnstat.", phonetic: "Ū-num dē-nā-ri-um kōns-tat.", zh: "一個銀幣（第納里烏斯）。" }
              ],
              quiz: [
                { q: "拉丁文中禮貌地說「請 / 拜託（please）」是哪個字？", options: ["Quaesō", "Valē", "Et"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "A2",
          desc: "學習羅馬書信格式、過去完成體與日常活動動詞變化。",
          lessons: [
            {
              id: "la-3-1",
              title: "羅馬書信開場與日常行程",
              focus: ["書信禮儀", "完成時態"],
              grammar: {
                title: "經典羅馬書信開頭「S.V.B.E.E.V.」",
                note: "西塞羅等羅馬作家寫信常寫 S.V.B.E.E.V. (Sī valēs, bene est; ego valeō)，意為「若你安好，便一切都好；我也安好」。"
              },
              vocab: [
                { id: "la-v8", word: "Hodiē", phonetic: "Ho-di-ē", meaning: "今天", usage: "時間副詞" },
                { id: "la-v9", word: "Ad forum eō", phonetic: "Ad fo-rum e-ō", meaning: "我去廣場（市集中心）", usage: "eō 表示「我去」" },
                { id: "la-v10", word: "Librum lēgī", phonetic: "Li-brum lē-gī", meaning: "我讀了一本書", usage: "完成時態範例" }
              ],
              dialogue: [
                { speaker: "友人", native: "Quō vādis hodiē?", phonetic: "Kwō wā-dis ho-di-ē?", zh: "你今天要去哪裡？" },
                { speaker: "你", native: "Ad forum eō ut amīcum videam.", phonetic: "Ad fo-rum e-ō ut a-mī-kum wi-de-am.", zh: "我去廣場見一位朋友。" }
              ],
              quiz: [
                { q: "「你去哪裡？」的經典拉丁文問法是：", options: ["Quō vādis?", "Quantum cōnstat?", "Grātiās agō"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B1",
          desc: "理解拉丁名言警句、奪格獨立結構與哲學思辨表達。",
          lessons: [
            {
              id: "la-4-1",
              title: "經典名言背後的文法智慧",
              focus: ["祈使語氣", "哲學格言"],
              grammar: {
                title: "「Carpe diem」(把握當下) 與祈使語氣",
                note: "Carpe 原意是「採摘（果實）」，比喻趁時機成熟把握今天，是動詞 carpō 的單數祈使式。"
              },
              vocab: [
                { id: "la-v11", word: "Carpe diem", phonetic: "Kar-pe di-em", meaning: "把握當下（採摘今日）", usage: "賀拉斯詩句，高頻文化用語" },
                { id: "la-v12", word: "Cōgitō, ergō sum", phonetic: "Kō-gi-tō, er-gō sum", meaning: "我思，故我在", usage: "笛卡兒哲學名言" },
                { id: "la-v13", word: "Per aspera ad astra", phonetic: "Per as-pe-ra ad as-tra", meaning: "循此苦旅，以達天際", usage: "逆境中奮鬥的座右銘" }
              ],
              dialogue: [
                { speaker: "導師", native: "Nōlī timēre; per aspera ad astra.", phonetic: "Nō-lī ti-mē-re; per as-pe-ra ad as-tra.", zh: "不要害怕；歷經艱辛終將抵達星辰。" }
              ],
              quiz: [
                { q: "「Per aspera ad astra」的意思是？", options: ["歷經艱辛，直達星辰", "我思故我在", "非常感謝你"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "B2+",
          desc: "深入閱讀法律、醫學與西塞羅演說修辭，掌握虛擬語氣與複雜從句。",
          lessons: [
            {
              id: "la-5-1",
              title: "法律格言與修辭句構",
              focus: ["法律拉丁文", "高階修辭"],
              grammar: {
                title: "「Audiātur et altera pars」(亦須聽取另一方之陳述)",
                note: "Audiātur 是第三人稱被動虛擬語氣，表達「應當被聽取」，常見於羅馬法與現代法治原則。"
              },
              vocab: [
                { id: "la-v14", word: "In dubiō prō reō", phonetic: "In du-bi-ō prō re-ō", meaning: "罪疑惟輕（有疑慮時有利於被告）", usage: "現代刑法核心原則" },
                { id: "la-v15", word: "Pacta sunt servanda", phonetic: "Pak-ta sunt ser-wan-da", meaning: "契約必須嚴守", usage: "民法與國際法基石" },
                { id: "la-v16", word: "Errāre hūmānum est", phonetic: "Er-rā-re hū-mā-num est", meaning: "人非聖賢，孰能無過", usage: "演說與文章常用修辭" }
              ],
              dialogue: [
                { speaker: "法學家", native: "Pacta sunt servanda; ergō fidem servāre dēbēmus.", phonetic: "Pak-ta sunt ser-wan-da...", zh: "契約必須信守；因此我們應當恪守承諾。" }
              ],
              quiz: [
                { q: "法律原則「契約必須嚴守」的拉丁文是？", options: ["Pacta sunt servanda", "Carpe diem", "Quō vādis"], answer: 0 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sa",
      name: "संस्कृतम्",
      flag: "🪷",
      speechLang: "hi-IN",
      subtitle: "從天城體發音、詞根變化到經典詩頌賞析的 5 級梵文路線",
      levels: [
        {
          level: 1,
          code: "Lv.1",
          title: "入門基礎 · Foundations",
          cefr: "Pre-A1",
          desc: "認識天城體（Devanagari）與國際轉寫（IAST），學會基本問候與自我介紹。",
          lessons: [
            {
              id: "sa-1-1",
              title: "合十問候與自我介紹",
              focus: ["天城體入門", "基礎問候"],
              grammar: {
                title: "「मम नाम ~ अस्ति」(我的名字是〜)",
                note: "「अस्ति (asti)」是「是／存在」的第三人稱單數動詞，通常置於句尾；「नमस्ते (Namaste)」字面意為「向你內在的神性致敬」。"
              },
              vocab: [
                { id: "sa-v1", word: "नमस्ते", phonetic: "Namaste", meaning: "你好 / 致敬", usage: "最通用且充滿敬意的問候" },
                { id: "sa-v2", word: "धन्यवादः", phonetic: "Dhanyavādaḥ", meaning: "謝謝", usage: "結尾的 ḥ (Visarga) 發輕微的「ह/ha」氣音" },
                { id: "sa-v3", word: "मम नाम", phonetic: "Mama nāma", meaning: "我的名字", usage: "自我介紹開頭必用" },
                { id: "sa-v4", word: "अहम्", phonetic: "Aham", meaning: "我", usage: "第一人稱單數代名詞" }
              ],
              dialogue: [
                { speaker: "Ananda", native: "नमस्ते! मम नाम आनन्दः अस्ति।", phonetic: "Namaste! Mama nāma Ānandaḥ asti.", zh: "你好！我的名字是阿難陀。" },
                { speaker: "Priya", native: "नमस्ते! कथम् अस्ति भवान्?", phonetic: "Namaste! Katham asti bhavān?", zh: "你好！你近來好嗎？" }
              ],
              quiz: [
                { q: "梵文中「謝謝」怎麼說？", options: ["धन्यवादः (Dhanyavādaḥ)", "नमस्ते (Namaste)", "अहम् (Aham)"], answer: 0 },
                { q: "「मम नाम ~ अस्ति」的意思是：", options: ["我的名字是〜", "你要去哪裡？", "非常抱歉"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 2,
          code: "Lv.2",
          title: "日常生存 · Survival",
          cefr: "A1",
          desc: "學習日常問安、水與食物詞彙，以及「需要 / 想要」的基本表達。",
          lessons: [
            {
              id: "sa-2-1",
              title: "日常寒暄與基本需求",
              focus: ["日常用語", "名詞單複數"],
              grammar: {
                title: "「कथम् अस्ति?」(好嗎？) 與「कुशलम्」(平安順遂)",
                note: "回答別人問候時常說「सर्वं कुशलम् (Sarvaṁ kuśalam)」，意即「一切安好」。"
              },
              vocab: [
                { id: "sa-v5", word: "सर्वं कुशलम्", phonetic: "Sarvaṁ kuśalam", meaning: "一切安好", usage: "回應問候的標準說法" },
                { id: "sa-v6", word: "जलम्", phonetic: "Jalam", meaning: "水", usage: "生活必備基礎名詞（中性）" },
                { id: "sa-v7", word: "कृपया", phonetic: "Kṛpayā", meaning: "請 / 麻煩您", usage: "請求時加在句首或句尾" }
              ],
              dialogue: [
                { speaker: "旅人", native: "कृपया जलं ददातु।", phonetic: "Kṛpayā jalaṁ dadātu.", zh: "請給我一些水。" },
                { speaker: "主人", native: "स्वीकरोतु, मित्रम्।", phonetic: "Svīkarotu, mitram.", zh: "請用，朋友。" }
              ],
              quiz: [
                { q: "想禮貌說「請（please）」時，梵文是哪個詞？", options: ["कृपया (Kṛpayā)", "जलम् (Jalam)", "धन्यवादः (Dhanyavādaḥ)"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 3,
          code: "Lv.3",
          title: "生活溝通 · Conversational",
          cefr: "A2",
          desc: "掌握動詞詞根（Dhātu）概念、瑜伽與靜心常用詞彙及日常動作表達。",
          lessons: [
            {
              id: "sa-3-1",
              title: "詞根變化與身心修習詞彙",
              focus: ["動詞詞根", "文化實用"],
              grammar: {
                title: "動詞現在式字尾「-मि (我) / -सि (你) / -ति (他)」",
                note: "例如詞根 √गम् (gam，走)：गच्छामि (我去)、गच्छसि (你去)、गच्छति (他去)。"
              },
              vocab: [
                { id: "sa-v8", word: "पठामि", phonetic: "Paṭhāmi", meaning: "我閱讀 / 我學習", usage: "詞根 √paṭh 加上第一人稱字尾 -āmi" },
                { id: "sa-v9", word: "प्राणः", phonetic: "Prāṇaḥ", meaning: "生命氣息 / 呼吸", usage: "瑜伽與中醫氣功常借用概念" },
                { id: "sa-v10", word: "शान्तिः", phonetic: "Śāntiḥ", meaning: "平靜 / 和平", usage: "冥想與祝福結束語" }
              ],
              dialogue: [
                { speaker: "學生", native: "अहं प्रतिदिनं संस्कृतं पठामि।", phonetic: "Ahaṁ pratidinaṁ saṁskṛtaṁ paṭhāmi.", zh: "我每天都學習梵文。" }
              ],
              quiz: [
                { q: "「पठामि (Paṭhāmi)」的字尾 -मि 表示主詞是：", options: ["我（第一人稱單數）", "你（第二人稱）", "他們（複數）"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 4,
          code: "Lv.4",
          title: "進階表達 · Intermediate",
          cefr: "B1",
          desc: "理解梵文核心「連聲規則（Sandhi）」與八大格位（Vibhakti）在句中的運作。",
          lessons: [
            {
              id: "sa-4-1",
              title: "連聲規則（Sandhi）與格言拆解",
              focus: ["連聲規則", "經典格言"],
              grammar: {
                title: "什麼是 Sandhi（連聲）？",
                note: "兩個相鄰的字在語音上自然融合，例如「सत्यम् + एव」連讀寫作「सत्यमेव」，讓誦讀如流水般順暢。"
              },
              vocab: [
                { id: "sa-v11", word: "सत्यमेव जयते", phonetic: "Satyameva jayate", meaning: "唯有真理必勝", usage: "《蒙達卡奧義書》名句，印度國徽格言" },
                { id: "sa-v12", word: "अहिंसा", phonetic: "Ahiṁsā", meaning: "不害 / 非暴力", usage: "a-（否定前綴）+ hiṁsā（傷害）" },
                { id: "sa-v13", word: "करुणा", phonetic: "Karuṇā", meaning: "慈悲", usage: "佛教與印度哲學核心詞" }
              ],
              dialogue: [
                { speaker: "智者", native: "अहिंसा परमो धर्मः।", phonetic: "Ahiṁsā paramo dharmaḥ.", zh: "不害（非暴力）是最高的準則。" }
              ],
              quiz: [
                { q: "「सत्यमेव जयते (Satyameva jayate)」的意思是？", options: ["唯有真理必勝", "一切安好", "我每天學習梵文"], answer: 0 }
              ]
            }
          ]
        },
        {
          level: 5,
          code: "Lv.5",
          title: "流利實戰 · Fluent",
          cefr: "B2+",
          desc: "賞析複合詞（Samāsa）、古典詩頌（Śloka）與哲學經典原典。",
          lessons: [
            {
              id: "sa-5-1",
              title: "《奧義書》與古典詩頌賞析",
              focus: ["複合詞", "原典賞析"],
              grammar: {
                title: "複合詞（Samāsa）的精煉美學",
                note: "梵文善於將多個名詞組合成長複合詞，如「वसुधैव कुटुम्बकम्」(整個世界是一個大家庭)，一語道盡宏大視野。"
              },
              vocab: [
                { id: "sa-v14", word: "वसुधैव कुटुम्बकम्", phonetic: "Vasudhaiva kuṭumbakam", meaning: "四海一家（世界本是一體家庭）", usage: "《大奧義書》經典名句" },
                { id: "sa-v15", word: "तमसो मा ज्योतिर्गमय", phonetic: "Tamaso mā jyotirgamaya", meaning: "引領我從黑暗走向光明", usage: "《廣林奧義書》祈願頌" }
              ],
              dialogue: [
                { speaker: "誦詩者", native: "असतो मा सद्गमय। तमसो मा ज्योतिर्गमय।", phonetic: "Asato mā sadgamaya. Tamaso mā jyotirgamaya.", zh: "引領我從虛幻走向真實；從黑暗走向光明。" }
              ],
              quiz: [
                { q: "「वसुधैव कुटुम्बकम्」表達的核心思想是：", options: ["世界本為一家", "契約必須嚴守", "請給我一杯水"], answer: 0 }
              ]
            }
          ]
        }
      ]
    }
  ],

  // 每日精選與每週更新教材庫
  weeklyPacks: [
    {
      weekId: "2026-W52",
      date: "2026-12-29",
      badge: "本週最新",
      title: "跨年與新年派對實用表達特輯",
      summary: "涵蓋 6 種語言的跨年祝福、派對寒暄與新年新希望表達，基礎與實用一次掌握。",
      items: [
        { langId: "ja", word: "よいお年を", phonetic: "Yoi otoshi o", meaning: "祝你過個好年（年底前用）", note: "12月31日前對同事朋友說；過了元旦則改說「あけましておめでとうございます」。" },
        { langId: "ko", word: "새해 복 많이 받으세요", phonetic: "Saehae bok mani badeuseyo", meaning: "新年快樂（祝新年多福）", note: "韓國新年最經典祝福語。" },
        { langId: "es", word: "¡Feliz Año Nuevo!", phonetic: "Fe-lis A-nyo Nue-vo", meaning: "新年快樂！", note: "注意 ñ 的鼻音發音。" },
        { langId: "en", word: "New Year's resolution", phonetic: "/njuː jɪərz ˌrezəˈluːʃən/", meaning: "新年新希望 / 年度目標", note: "例：My New Year's resolution is to speak Japanese every day." },
        { langId: "la", word: "Felicem Annum Novum!", phonetic: "Fē-lī-kem An-num No-wum!", meaning: "新年快樂！", note: "拉丁文祝賀新年順遂。" },
        { langId: "sa", word: "नववर्षस्य शुभाशयाः", phonetic: "Navavarṣasya śubhāśayāḥ", meaning: "謹祝新年吉祥如意", note: "nava（新）+ varṣa（年）組合而成的祝福語。" }
      ]
    },
    {
      weekId: "2026-W51",
      date: "2026-12-22",
      badge: "上週精選",
      title: "冬季旅遊與機場突發狀況應對",
      summary: "行李延誤、班機改期與冬季保暖購物高頻句型。",
      items: [
        { langId: "ja", word: "荷物が届いていません", phonetic: "Nimotsu ga todoite imasen", meaning: "我的行李還沒送到", note: "機場遺失行李櫃檯必備。" },
        { langId: "ko", word: "따뜻한 옷 추천해 주세요", phonetic: "Ttatteuthan ot chucheonhae juseyo", meaning: "請推薦保暖的衣服", note: "韓國冬季逛街實用句。" },
        { langId: "es", word: "Mi vuelo se retrasó", phonetic: "Mi vue-lo se re-tra-so", meaning: "我的班機延誤了", note: "機場改票溝通。" },
        { langId: "en", word: "Could you put me on the next flight?", phonetic: "/kʊd ju pʊt mi ɒn ðə nekst flaɪt/", meaning: "可以幫我安排下一班機嗎？", note: "班機取消或延誤時最有效率的請求。" }
      ]
    }
  ],

  // 模擬遠端課程同步 (可擴充為真實 API/JSON Feed)
  remoteUpdateSample: {
    weekId: "2026-W53-LIVE",
    date: "2026-12-29",
    badge: "即時同步",
    title: "每日微課：AI 時代與遠距工作高頻詞彙",
    summary: "剛從雲端教材庫同步的每日實用微課，結合科技新聞與日常溝通。",
    items: [
      { langId: "ja", word: "リモートワーク", phonetic: "Rimōto wāku", meaning: "遠距辦公", note: "日本職場極常見外來語。" },
      { langId: "ko", word: "비대면 회의", phonetic: "Bidaemyeon hoeui", meaning: "線上/非面對面會議", note: "韓國遠距會議常用詞。" },
      { langId: "es", word: "Trabajo remoto", phonetic: "Tra-ba-jo re-mo-to", meaning: "遠距工作", note: "拉美與西班牙科技業常見。" },
      { langId: "en", word: "Let's hop on a quick call", phonetic: "/lets hɒp ɒn ə kwɪk kɔːl/", meaning: "我們快速開個語音通話吧", note: "遠距團隊最常說的口語。" },
      { langId: "la", word: "Scientia potentia est", phonetic: "Ski-en-ti-a po-ten-ti-a est", meaning: "知識就是力量", note: "培根名言，科技與知識時代的經典拉丁文。" },
      { langId: "sa", word: "विद्या ददाति विनयम्", phonetic: "Vidyā dadāti vinayam", meaning: "學識賦予人謙遜", note: "古典梵文名言：vidyā（知識／智慧）帶來品格修養。" }
    ]
  }
};
