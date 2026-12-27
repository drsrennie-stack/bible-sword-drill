/* ============================================================
   Galilee Strike card bank
   bible-card-bank.js

   750 Bible trivia cards: 250 from Dr. Rennie's question bank and
   500 written by Claude in December 2026 (marked by: "claude").
   Her spreadsheet words each fact four ways. The game uses the
   Direct wording, so a fact is never asked twice in one game.

   Each card:
     dok      1 = Easy, 2 = Advanced, 3 = Expert
     q        the question
     answer   the answer shown after the player responds
     accept   answers the game takes as correct. Each inner list is
              one acceptable answer, and every word in it must be
              in what the player types. Small typos are forgiven.
     choices  the wrong answers shown when the player picks
              Multiple choice. Claude wrote these. The right
              answer is added and the order is shuffled.
     ref      the Bible reference shown with the answer
     groups   optional. Cards that share a group name are never
              asked in the same game, because they test the same
              fact or one gives away the other.
     note     optional. Shown with the answer when the question
              depends on translation or interpretation.
   ============================================================ */

window.BIBLE_CARD_BANK = {
 "courseLabel": "Bible Trivia",
 "modules": [
  {
   "id": "ot",
   "title": "Old Testament",
   "topics": [
    {
     "id": "ot-beginnings",
     "title": "Creation to the flood",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0001",
       "dok": 1,
       "q": "Who built the ark?",
       "answer": "Noah",
       "accept": [
        ["noah"]
       ],
       "ref": "Genesis 6:13-22",
       "choices": ["Moses", "Abraham", "Jonah"],
       "groups": ["p0001-1016"]
      },
      {
       "id": "BT0005",
       "dok": 1,
       "q": "Who was the first man?",
       "answer": "Adam",
       "accept": [
        ["adam"]
       ],
       "ref": "Genesis 2:7",
       "choices": ["Noah", "Abel", "Seth"],
       "groups": ["adam"]
      },
      {
       "id": "BT0009",
       "dok": 1,
       "q": "Who was the first woman?",
       "answer": "Eve",
       "accept": [
        ["eve"]
       ],
       "ref": "Genesis 2:21-23",
       "choices": ["Sarah", "Ruth", "Mary"],
       "groups": ["eve", "p0009-1004"]
      },
      {
       "id": "BT0013",
       "dok": 1,
       "q": "What garden did Adam and Eve inhabit?",
       "answer": "Eden",
       "accept": [
        ["eden"]
       ],
       "ref": "Genesis 2:8",
       "choices": ["Gethsemane", "Canaan", "Goshen"],
       "groups": ["adam", "eve"]
      },
      {
       "id": "BT0017",
       "dok": 1,
       "q": "Who killed Abel?",
       "answer": "Cain",
       "accept": [
        ["cain"]
       ],
       "ref": "Genesis 4:8",
       "choices": ["Seth", "Esau", "Enoch"]
      },
      {
       "id": "BT0021",
       "dok": 1,
       "q": "What sign did God place in the clouds after the flood?",
       "answer": "Rainbow",
       "accept": [
        ["rainbow"],
        ["bow"]
       ],
       "ref": "Genesis 9:13",
       "choices": ["A dove", "A star", "An olive branch"],
       "note": "Older translations say \"bow.\""
      },
      {
       "id": "BT0357",
       "dok": 1,
       "q": "Which book is first in the Bible?",
       "answer": "Genesis",
       "accept": [
        ["genesis"]
       ],
       "ref": "Genesis 1:1",
       "choices": ["Exodus", "Psalms", "Matthew"]
      },
      {
       "id": "BT0361",
       "dok": 1,
       "q": "What did God create on the first day?",
       "answer": "Light",
       "accept": [
        ["light"]
       ],
       "ref": "Genesis 1:3-5",
       "choices": ["The sun and moon", "Land and seas", "Animals"]
      },
      {
       "id": "BT0365",
       "dok": 1,
       "q": "On which day did God rest in the creation account?",
       "answer": "Seventh day",
       "accept": [
        ["seventh"],
        ["7th"],
        ["7"],
        ["seven"],
        ["sabbath"]
       ],
       "ref": "Genesis 2:2-3",
       "choices": ["First day", "Third day", "Sixth day"]
      },
      {
       "id": "BT0393",
       "dok": 1,
       "q": "From what material did God form Adam?",
       "answer": "Dust of the ground",
       "accept": [
        ["dust"],
        ["ground"],
        ["earth"],
        ["soil"],
        ["dirt"],
        ["clay"]
       ],
       "ref": "Genesis 2:7",
       "choices": ["Water", "A rib", "Stone"],
       "groups": ["adam"]
      },
      {
       "id": "BT0737",
       "dok": 3,
       "q": "Who was the father of Methuselah?",
       "answer": "Enoch",
       "accept": [
        ["enoch"]
       ],
       "ref": "Genesis 5:21",
       "choices": ["Lamech", "Jared", "Noah"]
      },
      {
       "id": "BT0741",
       "dok": 3,
       "q": "Who was the father of Noah?",
       "answer": "Lamech",
       "accept": [
        ["lamech"]
       ],
       "ref": "Genesis 5:28-29",
       "choices": ["Methuselah", "Enoch", "Shem"]
      },
      {
       "id": "BT0745",
       "dok": 3,
       "q": "How old was Methuselah when he died?",
       "answer": "969 years",
       "accept": [
        ["969"]
       ],
       "ref": "Genesis 5:27",
       "choices": ["930 years", "950 years", "777 years"]
      },
      {
       "id": "BT1001",
       "dok": 1,
       "q": "For how many days and nights did rain fall during the flood?",
       "answer": "Forty",
       "accept": [
        ["forty"],
        ["40"]
       ],
       "ref": "Genesis 7:12",
       "choices": ["Seven", "Twelve", "One hundred"],
       "by": "claude"
      },
      {
       "id": "BT1002",
       "dok": 1,
       "q": "Which animal tempted Eve to eat the forbidden fruit?",
       "answer": "The serpent",
       "accept": [
        ["serpent"],
        ["snake"]
       ],
       "ref": "Genesis 3:1-6",
       "choices": ["A lion", "A leopard", "A raven"],
       "by": "claude"
      },
      {
       "id": "BT1003",
       "dok": 1,
       "q": "What bird came back to Noah with an olive leaf?",
       "answer": "A dove",
       "accept": [
        ["dove"]
       ],
       "ref": "Genesis 8:11",
       "choices": ["A raven", "A sparrow", "An eagle"],
       "by": "claude"
      },
      {
       "id": "BT1004",
       "dok": 1,
       "q": "From what part of Adam did God make Eve?",
       "answer": "A rib",
       "accept": [
        ["rib"],
        ["side"]
       ],
       "ref": "Genesis 2:21-22",
       "choices": ["His heel", "His hand", "His heart"],
       "by": "claude",
       "groups": ["p0009-1004"]
      },
      {
       "id": "BT1005",
       "dok": 1,
       "q": "What did Adam and Eve sew together to cover themselves?",
       "answer": "Fig leaves",
       "accept": [
        ["fig", "leaves"],
        ["leaves"]
       ],
       "ref": "Genesis 3:7",
       "choices": ["Animal skins", "Palm branches", "Sheep's wool"],
       "by": "claude"
      },
      {
       "id": "BT1006",
       "dok": 1,
       "q": "What is the name of the tower people tried to build up to the heavens?",
       "answer": "Babel",
       "accept": [
        ["babel"],
        ["tower", "babel"]
       ],
       "ref": "Genesis 11:4,9",
       "choices": ["Siloam", "Shechem", "Nineveh"],
       "by": "claude",
       "groups": ["p1006-1026"]
      },
      {
       "id": "BT1007",
       "dok": 1,
       "q": "How many people were saved on the ark?",
       "answer": "Eight",
       "accept": [
        ["eight"],
        ["8"]
       ],
       "ref": "Genesis 7:13; 1 Peter 3:20",
       "choices": ["Two", "Four", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1008",
       "dok": 1,
       "q": "On which day did God create human beings?",
       "answer": "The sixth day",
       "accept": [
        ["sixth"],
        ["6"],
        ["6th"],
        ["six"]
       ],
       "ref": "Genesis 1:26-31",
       "choices": ["The third day", "The fourth day", "The fifth day"],
       "by": "claude"
      },
      {
       "id": "BT1009",
       "dok": 1,
       "q": "Who were the parents of Cain and Abel?",
       "answer": "Adam and Eve",
       "accept": [
        ["adam", "eve"]
       ],
       "ref": "Genesis 4:1-2",
       "choices": ["Abraham and Sarah", "Isaac and Rebekah", "Jacob and Rachel"],
       "by": "claude"
      },
      {
       "id": "BT1010",
       "dok": 2,
       "q": "What did Cain do for a living?",
       "answer": "He farmed the ground",
       "accept": [
        ["he", "farmed", "ground"],
        ["farmer"],
        ["farming"],
        ["farmed"],
        ["tiller"],
        ["tilled", "ground"],
        ["worked", "ground"],
        ["worked", "soil"]
       ],
       "ref": "Genesis 4:2",
       "choices": ["He kept sheep", "He hunted game", "He worked with metal"],
       "by": "claude",
       "groups": ["cain-abel-work"]
      },
      {
       "id": "BT1011",
       "dok": 2,
       "q": "What did Abel do for a living?",
       "answer": "He kept sheep",
       "accept": [
        ["he", "kept", "sheep"],
        ["shepherd"],
        ["sheep"],
        ["flocks"],
        ["herder"]
       ],
       "ref": "Genesis 4:2",
       "choices": ["He farmed the ground", "He hunted game", "He made musical instruments"],
       "by": "claude",
       "groups": ["cain-abel-work"]
      },
      {
       "id": "BT1012",
       "dok": 2,
       "q": "Which son did God give Eve after Abel was killed?",
       "answer": "Seth",
       "accept": [
        ["seth"]
       ],
       "ref": "Genesis 4:25",
       "choices": ["Enosh", "Ham", "Lamech"],
       "by": "claude"
      },
      {
       "id": "BT1013",
       "dok": 2,
       "q": "Who were Noah's three sons?",
       "answer": "Shem, Ham, and Japheth",
       "accept": [
        ["shem", "ham", "japheth"]
       ],
       "ref": "Genesis 6:10",
       "choices": ["Cain, Abel, and Seth", "Abram, Nahor, and Haran", "Gershon, Kohath, and Merari"],
       "by": "claude"
      },
      {
       "id": "BT1014",
       "dok": 2,
       "q": "On what mountains did the ark come to rest?",
       "answer": "Ararat",
       "accept": [
        ["ararat"]
       ],
       "ref": "Genesis 8:4",
       "choices": ["Sinai", "Carmel", "Hermon"],
       "by": "claude"
      },
      {
       "id": "BT1015",
       "dok": 2,
       "q": "What was the first bird Noah sent out of the ark?",
       "answer": "A raven",
       "accept": [
        ["raven"]
       ],
       "ref": "Genesis 8:6-7",
       "choices": ["A dove", "An eagle", "A sparrow"],
       "by": "claude"
      },
      {
       "id": "BT1016",
       "dok": 2,
       "q": "What kind of wood was Noah told to use for the ark?",
       "answer": "Gopher wood",
       "accept": [
        ["gopher", "wood"],
        ["gopher"],
        ["cypress"]
       ],
       "ref": "Genesis 6:14",
       "choices": ["Cedar", "Acacia", "Oak"],
       "by": "claude",
       "note": "Some translations say cypress wood.",
       "groups": ["p0001-1016"]
      },
      {
       "id": "BT1017",
       "dok": 2,
       "q": "How many decks did the ark have?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"]
       ],
       "ref": "Genesis 6:16",
       "choices": ["One", "Two", "Seven"],
       "by": "claude"
      },
      {
       "id": "BT1018",
       "dok": 2,
       "q": "What guarded the way to the tree of life after Adam and Eve left Eden?",
       "answer": "Cherubim and a flaming sword",
       "accept": [
        ["cherubim", "flaming", "sword"],
        ["cherubim"],
        ["cherub"],
        ["flaming", "sword"],
        ["angels"]
       ],
       "ref": "Genesis 3:24",
       "choices": ["A pillar of cloud", "A wall of fire", "Seraphim with six wings"],
       "by": "claude"
      },
      {
       "id": "BT1019",
       "dok": 2,
       "q": "What did God use to make clothing for Adam and Eve?",
       "answer": "Animal skins",
       "accept": [
        ["animal", "skins"],
        ["skins"],
        ["skin"],
        ["leather"]
       ],
       "ref": "Genesis 3:21",
       "choices": ["Fig leaves", "Linen", "Wool"],
       "by": "claude"
      },
      {
       "id": "BT1020",
       "dok": 2,
       "q": "What did God make on the second day?",
       "answer": "The sky",
       "accept": [
        ["sky"],
        ["firmament"],
        ["expanse"],
        ["heaven"],
        ["heavens"],
        ["vault"],
        ["dome"]
       ],
       "ref": "Genesis 1:6-8",
       "choices": ["Dry land", "The sun and moon", "Birds and fish"],
       "by": "claude"
      },
      {
       "id": "BT1021",
       "dok": 2,
       "q": "On which day did God make the sun, moon and stars?",
       "answer": "The fourth day",
       "accept": [
        ["fourth"],
        ["4"],
        ["4th"],
        ["four"]
       ],
       "ref": "Genesis 1:14-19",
       "choices": ["The first day", "The second day", "The fifth day"],
       "by": "claude"
      },
      {
       "id": "BT1022",
       "dok": 2,
       "q": "On which day did God create birds and sea creatures?",
       "answer": "The fifth day",
       "accept": [
        ["fifth"],
        ["5"],
        ["5th"],
        ["five"]
       ],
       "ref": "Genesis 1:20-23",
       "choices": ["The third day", "The fourth day", "The sixth day"],
       "by": "claude"
      },
      {
       "id": "BT1023",
       "dok": 2,
       "q": "In what land did Cain settle after he killed Abel?",
       "answer": "Nod",
       "accept": [
        ["nod"],
        ["land", "nod"]
       ],
       "ref": "Genesis 4:16",
       "choices": ["Ur", "Haran", "Canaan"],
       "by": "claude"
      },
      {
       "id": "BT1024",
       "dok": 2,
       "q": "Who walked with God and then was gone because God took him?",
       "answer": "Enoch",
       "accept": [
        ["enoch"]
       ],
       "ref": "Genesis 5:24",
       "choices": ["Methuselah", "Lamech", "Seth"],
       "by": "claude"
      },
      {
       "id": "BT1025",
       "dok": 2,
       "q": "How old was Noah when the flood came?",
       "answer": "600 years",
       "accept": [
        ["600"],
        ["six", "hundred"]
       ],
       "ref": "Genesis 7:6",
       "choices": ["120 years", "500 years", "950 years"],
       "by": "claude"
      },
      {
       "id": "BT1026",
       "dok": 2,
       "q": "In what land did people begin to build the tower of Babel?",
       "answer": "Shinar",
       "accept": [
        ["shinar"],
        ["land", "shinar"]
       ],
       "ref": "Genesis 11:2-4",
       "choices": ["Moab", "Bashan", "Gilead"],
       "by": "claude",
       "groups": ["p1006-1026"]
      },
      {
       "id": "BT1027",
       "dok": 2,
       "q": "What did the builders of Babel use in place of stone?",
       "answer": "Brick",
       "accept": [
        ["brick"],
        ["bricks"]
       ],
       "ref": "Genesis 11:3",
       "choices": ["Cedar", "Iron", "Bronze"],
       "by": "claude"
      },
      {
       "id": "BT1028",
       "dok": 2,
       "q": "What did Noah plant after the flood?",
       "answer": "A vineyard",
       "accept": [
        ["vineyard"],
        ["grapes"],
        ["vines"],
        ["vine"],
        ["grapevines"]
       ],
       "ref": "Genesis 9:20",
       "choices": ["A fig tree", "An olive grove", "A wheat field"],
       "by": "claude"
      },
      {
       "id": "BT1029",
       "dok": 3,
       "q": "Who was the mother of Jabal and Jubal?",
       "answer": "Adah",
       "accept": [
        ["adah"]
       ],
       "ref": "Genesis 4:19-21",
       "choices": ["Zillah", "Naamah", "Milcah"],
       "by": "claude",
       "groups": ["p1029-1030", "p1029-1033"]
      },
      {
       "id": "BT1030",
       "dok": 3,
       "q": "Which descendant of Cain was the father of all who play the harp?",
       "answer": "Jubal",
       "accept": [
        ["jubal"]
       ],
       "ref": "Genesis 4:21",
       "choices": ["Jabal", "Tubal-cain", "Irad"],
       "by": "claude",
       "groups": ["p1029-1030"]
      },
      {
       "id": "BT1031",
       "dok": 3,
       "q": "Which descendant of Cain forged tools of bronze and iron?",
       "answer": "Tubal-cain",
       "accept": [
        ["tubalcain"]
       ],
       "ref": "Genesis 4:22",
       "choices": ["Jubal", "Jabal", "Irad"],
       "by": "claude"
      },
      {
       "id": "BT1032",
       "dok": 3,
       "q": "Cain built a city and named it after his son. What was it called?",
       "answer": "Enoch",
       "accept": [
        ["enoch"]
       ],
       "ref": "Genesis 4:17",
       "choices": ["Irad", "Nod", "Lamech"],
       "by": "claude"
      },
      {
       "id": "BT1033",
       "dok": 3,
       "q": "Which man had two wives named Adah and Zillah?",
       "answer": "Lamech",
       "accept": [
        ["lamech"]
       ],
       "ref": "Genesis 4:19",
       "choices": ["Methushael", "Jared", "Kenan"],
       "by": "claude",
       "groups": ["p1029-1033"]
      },
      {
       "id": "BT1034",
       "dok": 3,
       "q": "Which river of Eden flowed around the land of Havilah?",
       "answer": "Pishon",
       "accept": [
        ["pishon"],
        ["pison"]
       ],
       "ref": "Genesis 2:11",
       "choices": ["Gihon", "Tigris", "Euphrates"],
       "by": "claude",
       "groups": ["eden-rivers"]
      },
      {
       "id": "BT1035",
       "dok": 3,
       "q": "Which river of Eden flowed around the land of Cush?",
       "answer": "Gihon",
       "accept": [
        ["gihon"]
       ],
       "ref": "Genesis 2:13",
       "choices": ["Pishon", "Tigris", "Euphrates"],
       "by": "claude",
       "groups": ["eden-rivers"],
       "note": "The King James Version calls Cush Ethiopia."
      },
      {
       "id": "BT1036",
       "dok": 3,
       "q": "How old was Adam when he died?",
       "answer": "930 years",
       "accept": [
        ["930"]
       ],
       "ref": "Genesis 5:5",
       "choices": ["912 years", "969 years", "777 years"],
       "by": "claude"
      },
      {
       "id": "BT1037",
       "dok": 3,
       "q": "How many years did Noah live in all?",
       "answer": "950 years",
       "accept": [
        ["950"]
       ],
       "ref": "Genesis 9:29",
       "choices": ["600 years", "930 years", "969 years"],
       "by": "claude"
      },
      {
       "id": "BT1038",
       "dok": 3,
       "q": "Who was the father of Enoch in the family line of Seth?",
       "answer": "Jared",
       "accept": [
        ["jared"]
       ],
       "ref": "Genesis 5:18",
       "choices": ["Mahalalel", "Kenan", "Lamech"],
       "by": "claude"
      },
      {
       "id": "BT1039",
       "dok": 3,
       "q": "Who was the father of Nimrod?",
       "answer": "Cush",
       "accept": [
        ["cush"]
       ],
       "ref": "Genesis 10:8",
       "choices": ["Canaan", "Put", "Mizraim"],
       "by": "claude"
      },
      {
       "id": "BT1040",
       "dok": 3,
       "q": "Which grandson of Noah was cursed because of what Ham did?",
       "answer": "Canaan",
       "accept": [
        ["canaan"]
       ],
       "ref": "Genesis 9:22-25",
       "choices": ["Cush", "Put", "Javan"],
       "by": "claude"
      },
      {
       "id": "BT1041",
       "dok": 3,
       "q": "The earth was divided in the days of which son of Eber?",
       "answer": "Peleg",
       "accept": [
        ["peleg"]
       ],
       "ref": "Genesis 10:25",
       "choices": ["Joktan", "Reu", "Serug"],
       "by": "claude"
      },
      {
       "id": "BT1042",
       "dok": 3,
       "q": "How many cubits long was the ark?",
       "answer": "300 cubits",
       "accept": [
        ["300", "cubits"],
        ["300"],
        ["three", "hundred"]
       ],
       "ref": "Genesis 6:15",
       "choices": ["30 cubits", "50 cubits", "450 cubits"],
       "by": "claude"
      },
      {
       "id": "BT1043",
       "dok": 3,
       "q": "How many days did the flood waters cover the earth before they began to go down?",
       "answer": "150 days",
       "accept": [
        ["150", "days"],
        ["150"],
        ["hundred", "fifty"],
        ["one", "hundred", "fifty"]
       ],
       "ref": "Genesis 7:24; 8:3",
       "choices": ["40 days", "7 days", "100 days"],
       "by": "claude"
      },
      {
       "id": "BT1044",
       "dok": 3,
       "q": "Which son of Shem was an ancestor of Abraham?",
       "answer": "Arphaxad",
       "accept": [
        ["arphaxad"],
        ["arpachshad"]
       ],
       "ref": "Genesis 11:10-26",
       "choices": ["Elam", "Asshur", "Lud"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-patriarchs",
     "title": "Abraham to Joseph",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0025",
       "dok": 1,
       "q": "Who was Abraham's wife?",
       "answer": "Sarah",
       "accept": [
        ["sarah"],
        ["sarai"]
       ],
       "ref": "Genesis 17:15",
       "choices": ["Rebekah", "Rachel", "Leah"],
       "groups": ["sarah", "p0025-1046"]
      },
      {
       "id": "BT0029",
       "dok": 1,
       "q": "Who was Abraham's promised son by Sarah?",
       "answer": "Isaac",
       "accept": [
        ["isaac"]
       ],
       "ref": "Genesis 21:1-3",
       "choices": ["Ishmael", "Jacob", "Esau"],
       "groups": ["sarah"]
      },
      {
       "id": "BT0033",
       "dok": 1,
       "q": "Who was Isaac's wife?",
       "answer": "Rebekah",
       "accept": [
        ["rebekah"],
        ["rebecca"],
        ["rebekka"]
       ],
       "ref": "Genesis 24:67",
       "choices": ["Rachel", "Leah", "Sarah"]
      },
      {
       "id": "BT0037",
       "dok": 1,
       "q": "Who was Jacob's twin brother?",
       "answer": "Esau",
       "accept": [
        ["esau"]
       ],
       "ref": "Genesis 25:24-26",
       "choices": ["Joseph", "Benjamin", "Ishmael"],
       "groups": ["esau"]
      },
      {
       "id": "BT0041",
       "dok": 1,
       "q": "What new name was given to Jacob?",
       "answer": "Israel",
       "accept": [
        ["israel"]
       ],
       "ref": "Genesis 32:28",
       "choices": ["Abraham", "Judah", "Joshua"]
      },
      {
       "id": "BT0045",
       "dok": 1,
       "q": "Who received a multicolored robe from his father?",
       "answer": "Joseph",
       "accept": [
        ["joseph"]
       ],
       "ref": "Genesis 37:3",
       "choices": ["Benjamin", "Reuben", "Judah"],
       "note": "Translations describe the robe differently: many colors, ornate, or long sleeved."
      },
      {
       "id": "BT0049",
       "dok": 1,
       "q": "In what country did Joseph become a ruler under Pharaoh?",
       "answer": "Egypt",
       "accept": [
        ["egypt"]
       ],
       "ref": "Genesis 41:40-43",
       "choices": ["Babylon", "Assyria", "Persia"]
      },
      {
       "id": "BT0397",
       "dok": 2,
       "q": "What was the name of Abraham's nephew?",
       "answer": "Lot",
       "accept": [
        ["lot"]
       ],
       "ref": "Genesis 11:27",
       "choices": ["Laban", "Isaac", "Ishmael"]
      },
      {
       "id": "BT0401",
       "dok": 2,
       "q": "Who was Hagar's son?",
       "answer": "Ishmael",
       "accept": [
        ["ishmael"]
       ],
       "ref": "Genesis 16:15",
       "choices": ["Isaac", "Esau", "Jacob"]
      },
      {
       "id": "BT0405",
       "dok": 2,
       "q": "What was the name of Isaac's son who sold his birthright?",
       "answer": "Esau",
       "accept": [
        ["esau"]
       ],
       "ref": "Genesis 25:29-34",
       "choices": ["Jacob", "Reuben", "Ishmael"],
       "groups": ["esau", "p0405-1048"]
      },
      {
       "id": "BT0409",
       "dok": 2,
       "q": "Which son of Jacob was born to Rachel first?",
       "answer": "Joseph",
       "accept": [
        ["joseph"]
       ],
       "ref": "Genesis 30:22-24",
       "choices": ["Benjamin", "Reuben", "Judah"],
       "groups": ["rachel"]
      },
      {
       "id": "BT0413",
       "dok": 2,
       "q": "Which son of Jacob was born to Rachel second?",
       "answer": "Benjamin",
       "accept": [
        ["benjamin"]
       ],
       "ref": "Genesis 35:16-18",
       "choices": ["Joseph", "Dan", "Judah"],
       "groups": ["rachel", "p0413-1079"]
      },
      {
       "id": "BT0417",
       "dok": 2,
       "q": "Who was Joseph's younger full brother?",
       "answer": "Benjamin",
       "accept": [
        ["benjamin"]
       ],
       "ref": "Genesis 35:24",
       "choices": ["Reuben", "Simeon", "Judah"],
       "groups": ["rachel"]
      },
      {
       "id": "BT0421",
       "dok": 2,
       "q": "What did Joseph store during Egypt's seven abundant years?",
       "answer": "Grain",
       "accept": [
        ["grain"],
        ["corn"],
        ["wheat"],
        ["food"],
        ["crops"]
       ],
       "ref": "Genesis 41:48-49",
       "choices": ["Gold", "Livestock", "Wine"]
      },
      {
       "id": "BT0749",
       "dok": 3,
       "q": "Who was Abraham's father?",
       "answer": "Terah",
       "accept": [
        ["terah"]
       ],
       "ref": "Genesis 11:26",
       "choices": ["Nahor", "Haran", "Laban"]
      },
      {
       "id": "BT0753",
       "dok": 3,
       "q": "Who was the priest-king of Salem who blessed Abram?",
       "answer": "Melchizedek",
       "accept": [
        ["melchizedek"],
        ["melchisedec"],
        ["melchisedek"]
       ],
       "ref": "Genesis 14:18-20",
       "choices": ["Abimelech", "Jethro", "Balak"]
      },
      {
       "id": "BT0757",
       "dok": 3,
       "q": "Who was Rebekah's brother?",
       "answer": "Laban",
       "accept": [
        ["laban"]
       ],
       "ref": "Genesis 24:29",
       "choices": ["Bethuel", "Lot", "Nahor"]
      },
      {
       "id": "BT0761",
       "dok": 3,
       "q": "Who was the mother of Dan and Naphtali?",
       "answer": "Bilhah",
       "accept": [
        ["bilhah"]
       ],
       "ref": "Genesis 30:3-8",
       "choices": ["Zilpah", "Leah", "Rachel"]
      },
      {
       "id": "BT0765",
       "dok": 3,
       "q": "Who was the mother of Gad and Asher?",
       "answer": "Zilpah",
       "accept": [
        ["zilpah"]
       ],
       "ref": "Genesis 30:9-13",
       "choices": ["Bilhah", "Leah", "Rachel"]
      },
      {
       "id": "BT0769",
       "dok": 3,
       "q": "Which son of Jacob was the father of Ephraim and Manasseh?",
       "answer": "Joseph",
       "accept": [
        ["joseph"]
       ],
       "ref": "Genesis 41:50-52",
       "choices": ["Judah", "Benjamin", "Levi"]
      },
      {
       "id": "BT0773",
       "dok": 3,
       "q": "Who was Joseph's Egyptian wife?",
       "answer": "Asenath",
       "accept": [
        ["asenath"]
       ],
       "ref": "Genesis 41:45",
       "choices": ["Zipporah", "Hagar", "Keturah"]
      },
      {
       "id": "BT1045",
       "dok": 1,
       "q": "What was Abraham's name before God changed it?",
       "answer": "Abram",
       "accept": [
        ["abram"]
       ],
       "ref": "Genesis 17:5",
       "choices": ["Terah", "Nahor", "Haran"],
       "by": "claude"
      },
      {
       "id": "BT1046",
       "dok": 1,
       "q": "What was Sarah's name before God changed it?",
       "answer": "Sarai",
       "accept": [
        ["sarai"]
       ],
       "ref": "Genesis 17:15",
       "choices": ["Keturah", "Milcah", "Hagar"],
       "by": "claude",
       "groups": ["p0025-1046"]
      },
      {
       "id": "BT1047",
       "dok": 1,
       "q": "How many sons did Jacob have?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Genesis 35:22",
       "choices": ["Three", "Seven", "Ten"],
       "by": "claude"
      },
      {
       "id": "BT1048",
       "dok": 1,
       "q": "What did Esau get in exchange for his birthright?",
       "answer": "A bowl of stew",
       "accept": [
        ["bowl", "stew"],
        ["stew"],
        ["soup"],
        ["pottage"],
        ["lentils"],
        ["lentil", "stew"],
        ["food"],
        ["bread"]
       ],
       "ref": "Genesis 25:29-34",
       "choices": ["A field", "A new robe", "A flock of goats"],
       "by": "claude",
       "groups": ["p0405-1048"]
      },
      {
       "id": "BT1049",
       "dok": 1,
       "q": "What did Jacob see in his dream at Bethel?",
       "answer": "A ladder to heaven",
       "accept": [
        ["ladder", "heaven"],
        ["ladder"],
        ["stairway"],
        ["staircase"],
        ["stairs"]
       ],
       "ref": "Genesis 28:12",
       "choices": ["A burning bush", "A wheel within a wheel", "A valley of bones"],
       "by": "claude"
      },
      {
       "id": "BT1050",
       "dok": 1,
       "q": "What did Lot's wife become when she looked back?",
       "answer": "A pillar of salt",
       "accept": [
        ["pillar", "salt"],
        ["salt"]
       ],
       "ref": "Genesis 19:26",
       "choices": ["A pillar of stone", "A heap of ashes", "A withered tree"],
       "by": "claude"
      },
      {
       "id": "BT1051",
       "dok": 1,
       "q": "Which two cities did God destroy with fire and sulfur?",
       "answer": "Sodom and Gomorrah",
       "accept": [
        ["sodom", "gomorrah"]
       ],
       "ref": "Genesis 19:24",
       "choices": ["Tyre and Sidon", "Jericho and Ai", "Nineveh and Babylon"],
       "by": "claude"
      },
      {
       "id": "BT1052",
       "dok": 1,
       "q": "Where did Joseph's brothers throw him before they sold him?",
       "answer": "Into a pit",
       "accept": [
        ["into", "pit"],
        ["pit"],
        ["cistern"],
        ["well"],
        ["hole"]
       ],
       "ref": "Genesis 37:24",
       "choices": ["Into a lions' den", "Into a prison", "Into a river"],
       "by": "claude"
      },
      {
       "id": "BT1053",
       "dok": 1,
       "q": "Whose dreams about cows and grain did Joseph explain?",
       "answer": "Pharaoh's",
       "accept": [
        ["pharaoh"]
       ],
       "ref": "Genesis 41:1-32",
       "choices": ["Potiphar's", "Jacob's", "The baker's"],
       "by": "claude"
      },
      {
       "id": "BT1054",
       "dok": 1,
       "q": "What animal did Abraham offer in place of Isaac?",
       "answer": "A ram",
       "accept": [
        ["ram"]
       ],
       "ref": "Genesis 22:13",
       "choices": ["A lamb", "A goat", "A bull"],
       "by": "claude"
      },
      {
       "id": "BT1055",
       "dok": 1,
       "q": "Which two sisters did Jacob marry?",
       "answer": "Leah and Rachel",
       "accept": [
        ["leah", "rachel"]
       ],
       "ref": "Genesis 29:16-28",
       "choices": ["Sarah and Hagar", "Ruth and Orpah", "Mary and Martha"],
       "by": "claude"
      },
      {
       "id": "BT1056",
       "dok": 1,
       "q": "Who helped Jacob trick his father Isaac?",
       "answer": "Rebekah",
       "accept": [
        ["rebekah"],
        ["rebecca"],
        ["mother"],
        ["his", "mother"]
       ],
       "ref": "Genesis 27:6-17",
       "choices": ["Laban", "Rachel", "Leah"],
       "by": "claude"
      },
      {
       "id": "BT1057",
       "dok": 2,
       "q": "From what city did Abraham's family first set out?",
       "answer": "Ur",
       "accept": [
        ["ur"],
        ["ur", "chaldeans"],
        ["ur", "chaldees"]
       ],
       "ref": "Genesis 11:31",
       "choices": ["Haran", "Babylon", "Damascus"],
       "by": "claude"
      },
      {
       "id": "BT1058",
       "dok": 2,
       "q": "How old was Abraham when Isaac was born?",
       "answer": "100 years",
       "accept": [
        ["100"],
        ["hundred"],
        ["one", "hundred"]
       ],
       "ref": "Genesis 21:5",
       "choices": ["75 years", "90 years", "120 years"],
       "by": "claude"
      },
      {
       "id": "BT1059",
       "dok": 2,
       "q": "Who was Sarah's Egyptian servant?",
       "answer": "Hagar",
       "accept": [
        ["hagar"]
       ],
       "ref": "Genesis 16:1",
       "choices": ["Zilpah", "Bilhah", "Keturah"],
       "by": "claude"
      },
      {
       "id": "BT1060",
       "dok": 2,
       "q": "In what land was Abraham told to offer Isaac?",
       "answer": "Moriah",
       "accept": [
        ["moriah"],
        ["land", "moriah"]
       ],
       "ref": "Genesis 22:2",
       "choices": ["Sinai", "Nebo", "Gilead"],
       "by": "claude"
      },
      {
       "id": "BT1061",
       "dok": 2,
       "q": "How many years did Jacob first agree to work for Rachel?",
       "answer": "Seven years",
       "accept": [
        ["seven"],
        ["7"]
       ],
       "ref": "Genesis 29:18",
       "choices": ["Three years", "Ten years", "Twenty years"],
       "by": "claude"
      },
      {
       "id": "BT1062",
       "dok": 2,
       "q": "Which brother talked the others out of killing Joseph because he hoped to rescue him?",
       "answer": "Reuben",
       "accept": [
        ["reuben"]
       ],
       "ref": "Genesis 37:21-22",
       "choices": ["Judah", "Simeon", "Levi"],
       "by": "claude"
      },
      {
       "id": "BT1063",
       "dok": 2,
       "q": "Which brother suggested selling Joseph to the traders?",
       "answer": "Judah",
       "accept": [
        ["judah"]
       ],
       "ref": "Genesis 37:26-27",
       "choices": ["Reuben", "Simeon", "Dan"],
       "by": "claude"
      },
      {
       "id": "BT1064",
       "dok": 2,
       "q": "Which Egyptian official bought Joseph?",
       "answer": "Potiphar",
       "accept": [
        ["potiphar"]
       ],
       "ref": "Genesis 39:1",
       "choices": ["The chief cupbearer", "The chief baker", "The prison keeper"],
       "by": "claude"
      },
      {
       "id": "BT1065",
       "dok": 2,
       "q": "Which fellow prisoner forgot about Joseph after he was set free?",
       "answer": "The cupbearer",
       "accept": [
        ["cupbearer"],
        ["butler"],
        ["cup", "bearer"],
        ["chief", "cupbearer"],
        ["chief", "butler"]
       ],
       "ref": "Genesis 40:21-23",
       "choices": ["The baker", "The jailer", "The captain of the guard"],
       "by": "claude"
      },
      {
       "id": "BT1066",
       "dok": 2,
       "q": "In whose sack was Joseph's silver cup found?",
       "answer": "Benjamin's",
       "accept": [
        ["benjamin"]
       ],
       "ref": "Genesis 44:12",
       "choices": ["Reuben's", "Simeon's", "Judah's"],
       "by": "claude"
      },
      {
       "id": "BT1067",
       "dok": 2,
       "q": "In what region of Egypt did Jacob's family settle?",
       "answer": "Goshen",
       "accept": [
        ["goshen"],
        ["land", "goshen"]
       ],
       "ref": "Genesis 47:6",
       "choices": ["Succoth", "Midian", "Pithom"],
       "by": "claude"
      },
      {
       "id": "BT1068",
       "dok": 2,
       "q": "What did Jacob name the place where he wrestled until daybreak?",
       "answer": "Peniel",
       "accept": [
        ["peniel"],
        ["penuel"]
       ],
       "ref": "Genesis 32:24-30",
       "choices": ["Bethel", "Hebron", "Mizpah"],
       "by": "claude"
      },
      {
       "id": "BT1069",
       "dok": 3,
       "q": "Whom did Abraham marry after Sarah died?",
       "answer": "Keturah",
       "accept": [
        ["keturah"]
       ],
       "ref": "Genesis 25:1",
       "choices": ["Hagar", "Milcah", "Basemath"],
       "by": "claude"
      },
      {
       "id": "BT1070",
       "dok": 3,
       "q": "From whom did Abraham buy the cave of Machpelah?",
       "answer": "Ephron",
       "accept": [
        ["ephron"],
        ["ephron", "hittite"]
       ],
       "ref": "Genesis 23:16-18",
       "choices": ["Abimelech", "Mamre", "Hamor"],
       "by": "claude"
      },
      {
       "id": "BT1071",
       "dok": 3,
       "q": "Which servant from Damascus did Abraham expect to be his heir?",
       "answer": "Eliezer",
       "accept": [
        ["eliezer"]
       ],
       "ref": "Genesis 15:2",
       "choices": ["Phicol", "Hirah", "Ephron"],
       "by": "claude"
      },
      {
       "id": "BT1072",
       "dok": 3,
       "q": "Who was Rebekah's father?",
       "answer": "Bethuel",
       "accept": [
        ["bethuel"]
       ],
       "ref": "Genesis 24:15",
       "choices": ["Nahor", "Laban", "Haran"],
       "by": "claude",
       "groups": ["bethuel"]
      },
      {
       "id": "BT1073",
       "dok": 3,
       "q": "Who was Nahor's wife and the mother of Bethuel?",
       "answer": "Milcah",
       "accept": [
        ["milcah"]
       ],
       "ref": "Genesis 22:20-24",
       "choices": ["Keturah", "Adah", "Reumah"],
       "by": "claude",
       "groups": ["bethuel"]
      },
      {
       "id": "BT1074",
       "dok": 3,
       "q": "What was Bethel called before Jacob renamed it?",
       "answer": "Luz",
       "accept": [
        ["luz"]
       ],
       "ref": "Genesis 28:19",
       "choices": ["Ai", "Salem", "Kiriath-arba"],
       "by": "claude"
      },
      {
       "id": "BT1075",
       "dok": 3,
       "q": "What was the name of the daughter Leah had with Jacob?",
       "answer": "Dinah",
       "accept": [
        ["dinah"]
       ],
       "ref": "Genesis 30:21",
       "choices": ["Tamar", "Serah", "Zilpah"],
       "by": "claude"
      },
      {
       "id": "BT1076",
       "dok": 3,
       "q": "Which two sons of Jacob attacked the city of Shechem to avenge their sister?",
       "answer": "Simeon and Levi",
       "accept": [
        ["simeon", "levi"]
       ],
       "ref": "Genesis 34:25",
       "choices": ["Reuben and Judah", "Dan and Naphtali", "Gad and Asher"],
       "by": "claude"
      },
      {
       "id": "BT1077",
       "dok": 3,
       "q": "Which daughter-in-law of Judah was the mother of Perez and Zerah?",
       "answer": "Tamar",
       "accept": [
        ["tamar"]
       ],
       "ref": "Genesis 38:24-30",
       "choices": ["Dinah", "Shua", "Asenath"],
       "by": "claude"
      },
      {
       "id": "BT1078",
       "dok": 3,
       "q": "What did Rachel steal from her father Laban?",
       "answer": "His household gods",
       "accept": [
        ["his", "household", "gods"],
        ["household", "idols"],
        ["idols"],
        ["images"],
        ["teraphim"],
        ["gods"]
       ],
       "ref": "Genesis 31:19",
       "choices": ["His silver cup", "His signet ring", "His best robe"],
       "by": "claude"
      },
      {
       "id": "BT1079",
       "dok": 3,
       "q": "What did Rachel name her second son before Jacob called him Benjamin?",
       "answer": "Ben-oni",
       "accept": [
        ["benoni"],
        ["ben", "oni"]
       ],
       "ref": "Genesis 35:18",
       "choices": ["Ben-ammi", "Perez", "Shelah"],
       "by": "claude",
       "groups": ["p0413-1079"]
      },
      {
       "id": "BT1080",
       "dok": 3,
       "q": "How old was Joseph when he died?",
       "answer": "110 years",
       "accept": [
        ["110"]
       ],
       "ref": "Genesis 50:26",
       "choices": ["120 years", "147 years", "175 years"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-exodus",
     "title": "Moses and the wilderness",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0053",
       "dok": 1,
       "q": "Who found the infant Moses in a basket?",
       "answer": "Pharaoh's daughter",
       "accept": [
        ["pharaoh", "daughter"],
        ["daughter", "pharaoh"],
        ["princess"]
       ],
       "ref": "Exodus 2:5-10",
       "choices": ["Miriam", "Jochebed", "Zipporah"]
      },
      {
       "id": "BT0057",
       "dok": 1,
       "q": "Who was Moses' brother?",
       "answer": "Aaron",
       "accept": [
        ["aaron"]
       ],
       "ref": "Exodus 4:14",
       "choices": ["Joshua", "Caleb", "Hur"],
       "groups": ["moses-aaron"]
      },
      {
       "id": "BT0061",
       "dok": 1,
       "q": "Who was Moses' sister?",
       "answer": "Miriam",
       "accept": [
        ["miriam"]
       ],
       "ref": "Exodus 15:20",
       "choices": ["Zipporah", "Deborah", "Jochebed"]
      },
      {
       "id": "BT0065",
       "dok": 1,
       "q": "What body of water did Israel cross after leaving Egypt?",
       "answer": "The Red Sea",
       "accept": [
        ["red", "sea"],
        ["sea", "reeds"],
        ["reed", "sea"],
        ["yam", "suph"]
       ],
       "ref": "Exodus 14:21-22",
       "choices": ["The Dead Sea", "The Sea of Galilee", "The Mediterranean Sea"],
       "note": "The Hebrew name is Yam Suph, which some translate as Sea of Reeds."
      },
      {
       "id": "BT0069",
       "dok": 1,
       "q": "What food appeared on the ground for Israel in the wilderness?",
       "answer": "Manna",
       "accept": [
        ["manna"]
       ],
       "ref": "Exodus 16:14-15",
       "choices": ["Figs", "Barley loaves", "Grapes"]
      },
      {
       "id": "BT0073",
       "dok": 1,
       "q": "On what mountain did Moses receive the commandments?",
       "answer": "Mount Sinai",
       "accept": [
        ["sinai"],
        ["horeb"]
       ],
       "ref": "Exodus 19:20; 20:1-17",
       "choices": ["Mount Carmel", "Mount Ararat", "Mount Nebo"],
       "groups": ["sinai"],
       "note": "Deuteronomy calls this mountain Horeb."
      },
      {
       "id": "BT0077",
       "dok": 1,
       "q": "How many commandments are in the Decalogue?",
       "answer": "Ten",
       "accept": [
        ["ten"],
        ["10"]
       ],
       "ref": "Exodus 34:28",
       "choices": ["Seven", "Twelve", "Forty"],
       "groups": ["sinai"],
       "note": "Jewish, Catholic and Protestant traditions divide the ten differently."
      },
      {
       "id": "BT0369",
       "dok": 1,
       "q": "Who received the Ten Commandments?",
       "answer": "Moses",
       "accept": [
        ["moses"]
       ],
       "ref": "Exodus 20:1-17",
       "choices": ["Aaron", "Joshua", "Abraham"],
       "groups": ["sinai"]
      },
      {
       "id": "BT0373",
       "dok": 1,
       "q": "Who led the Israelites out of Egypt?",
       "answer": "Moses",
       "accept": [
        ["moses"]
       ],
       "ref": "Exodus 12:31-42",
       "choices": ["Joshua", "Joseph", "Abraham"]
      },
      {
       "id": "BT0425",
       "dok": 2,
       "q": "Who was Moses' father-in-law?",
       "answer": "Jethro",
       "accept": [
        ["jethro"],
        ["reuel"]
       ],
       "ref": "Exodus 3:1",
       "choices": ["Laban", "Aaron", "Hur"],
       "note": "Exodus 2:18 calls him Reuel."
      },
      {
       "id": "BT0429",
       "dok": 2,
       "q": "Who made the golden calf for Israel?",
       "answer": "Aaron",
       "accept": [
        ["aaron"]
       ],
       "ref": "Exodus 32:2-4",
       "choices": ["Moses", "Joshua", "Korah"],
       "groups": ["p0429-1086"]
      },
      {
       "id": "BT0433",
       "dok": 2,
       "q": "Which tribe was assigned priestly and sanctuary duties?",
       "answer": "Levi",
       "accept": [
        ["levi"],
        ["levites"],
        ["levite"]
       ],
       "ref": "Numbers 3:5-10",
       "choices": ["Judah", "Benjamin", "Ephraim"]
      },
      {
       "id": "BT0437",
       "dok": 2,
       "q": "Who was the high priest after Aaron?",
       "answer": "Eleazar",
       "accept": [
        ["eleazar"]
       ],
       "ref": "Numbers 20:25-28",
       "choices": ["Joshua", "Eli", "Caleb"]
      },
      {
       "id": "BT0441",
       "dok": 2,
       "q": "Who was the Moabite king who hired Balaam?",
       "answer": "Balak",
       "accept": [
        ["balak"]
       ],
       "ref": "Numbers 22:2-6",
       "choices": ["Og", "Sihon", "Eglon"]
      },
      {
       "id": "BT0445",
       "dok": 2,
       "q": "What animal spoke to Balaam?",
       "answer": "Donkey",
       "accept": [
        ["donkey"],
        ["ass"]
       ],
       "ref": "Numbers 22:28",
       "choices": ["Camel", "Serpent", "Raven"]
      },
      {
       "id": "BT0777",
       "dok": 3,
       "q": "Who was the father of Moses and Aaron?",
       "answer": "Amram",
       "accept": [
        ["amram"]
       ],
       "ref": "Exodus 6:20",
       "choices": ["Kohath", "Levi", "Jethro"],
       "groups": ["moses-aaron"]
      },
      {
       "id": "BT0781",
       "dok": 3,
       "q": "Who was the mother of Moses and Aaron?",
       "answer": "Jochebed",
       "accept": [
        ["jochebed"]
       ],
       "ref": "Exodus 6:20",
       "choices": ["Miriam", "Zipporah", "Elisheba"],
       "groups": ["moses-aaron"]
      },
      {
       "id": "BT0785",
       "dok": 3,
       "q": "Who designed much of the tabernacle craftsmanship?",
       "answer": "Bezalel",
       "accept": [
        ["bezalel"],
        ["bezaleel"]
       ],
       "ref": "Exodus 31:1-5",
       "choices": ["Hiram", "Aaron", "Hur"],
       "groups": ["bezalel"]
      },
      {
       "id": "BT0789",
       "dok": 3,
       "q": "Who assisted Bezalel in tabernacle craftsmanship?",
       "answer": "Oholiab",
       "accept": [
        ["oholiab"],
        ["aholiab"]
       ],
       "ref": "Exodus 31:6",
       "choices": ["Hur", "Ithamar", "Hiram"],
       "groups": ["bezalel"]
      },
      {
       "id": "BT0793",
       "dok": 3,
       "q": "Which two sons of Aaron died after offering unauthorized fire?",
       "answer": "Nadab and Abihu",
       "accept": [
        ["nadab", "abihu"]
       ],
       "ref": "Leviticus 10:1-2",
       "choices": ["Eleazar and Ithamar", "Hophni and Phinehas", "Korah and Dathan"]
      },
      {
       "id": "BT0797",
       "dok": 3,
       "q": "Who was the father of Phinehas the priest?",
       "answer": "Eleazar",
       "accept": [
        ["eleazar"]
       ],
       "ref": "Numbers 25:11",
       "choices": ["Aaron", "Ithamar", "Nadab"]
      },
      {
       "id": "BT0801",
       "dok": 3,
       "q": "Which two spies urged Israel to enter Canaan despite fear?",
       "answer": "Joshua and Caleb",
       "accept": [
        ["joshua", "caleb"]
       ],
       "ref": "Numbers 14:6-9",
       "choices": ["Moses and Aaron", "Nadab and Abihu", "Eldad and Medad"]
      },
      {
       "id": "BT0805",
       "dok": 3,
       "q": "Who was Caleb's father?",
       "answer": "Jephunneh",
       "accept": [
        ["jephunneh"]
       ],
       "ref": "Numbers 13:6",
       "choices": ["Nun", "Hur", "Jesse"]
      },
      {
       "id": "BT0809",
       "dok": 3,
       "q": "Who was the king of Bashan defeated by Israel?",
       "answer": "Og",
       "accept": [
        ["og"]
       ],
       "ref": "Numbers 21:33-35",
       "choices": ["Sihon", "Balak", "Eglon"]
      },
      {
       "id": "BT0813",
       "dok": 3,
       "q": "Who was the Amorite king defeated at Heshbon?",
       "answer": "Sihon",
       "accept": [
        ["sihon"]
       ],
       "ref": "Numbers 21:21-26",
       "choices": ["Og", "Balak", "Agag"]
      },
      {
       "id": "BT1081",
       "dok": 1,
       "q": "How many plagues did God send on Egypt?",
       "answer": "Ten",
       "accept": [
        ["ten"],
        ["10"]
       ],
       "ref": "Exodus 7:14-12:30",
       "choices": ["Three", "Seven", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1082",
       "dok": 1,
       "q": "What did Moses see that was on fire but did not burn up?",
       "answer": "A bush",
       "accept": [
        ["bush"],
        ["burning", "bush"]
       ],
       "ref": "Exodus 3:2",
       "choices": ["An altar", "An olive tree", "A tent"],
       "by": "claude"
      },
      {
       "id": "BT1083",
       "dok": 1,
       "q": "What river turned to blood in the first plague?",
       "answer": "The Nile",
       "accept": [
        ["nile"]
       ],
       "ref": "Exodus 7:17-21",
       "choices": ["The Jordan", "The Euphrates", "The Tigris"],
       "by": "claude"
      },
      {
       "id": "BT1084",
       "dok": 1,
       "q": "What feast recalls the night God spared Israel's homes in Egypt?",
       "answer": "Passover",
       "accept": [
        ["passover"]
       ],
       "ref": "Exodus 12:11-14,27",
       "choices": ["Pentecost", "Purim", "Tabernacles"],
       "by": "claude"
      },
      {
       "id": "BT1085",
       "dok": 1,
       "q": "What did God use to light the way for Israel at night?",
       "answer": "A pillar of fire",
       "accept": [
        ["pillar", "fire"],
        ["fire"]
       ],
       "ref": "Exodus 13:21",
       "choices": ["A pillar of cloud", "The full moon", "A golden lampstand"],
       "by": "claude"
      },
      {
       "id": "BT1086",
       "dok": 1,
       "q": "What idol did Israel worship while Moses was on the mountain?",
       "answer": "A golden calf",
       "accept": [
        ["golden", "calf"],
        ["calf"],
        ["gold", "calf"]
       ],
       "ref": "Exodus 32:1-8",
       "choices": ["A bronze serpent", "An image of Baal", "A golden lion"],
       "by": "claude",
       "groups": ["p0429-1086"]
      },
      {
       "id": "BT1087",
       "dok": 1,
       "q": "What came out of the rock when Moses struck it?",
       "answer": "Water",
       "accept": [
        ["water"]
       ],
       "ref": "Exodus 17:6",
       "choices": ["Manna", "Honey", "Oil"],
       "by": "claude"
      },
      {
       "id": "BT1088",
       "dok": 1,
       "q": "How many years did Israel wander in the wilderness?",
       "answer": "Forty years",
       "accept": [
        ["forty"],
        ["40"]
       ],
       "ref": "Numbers 14:33-34",
       "choices": ["Seven years", "Twelve years", "Seventy years"],
       "by": "claude"
      },
      {
       "id": "BT1089",
       "dok": 1,
       "q": "How many men did Moses send to spy out Canaan?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Numbers 13:2-16; Deuteronomy 1:23",
       "choices": ["Two", "Ten", "Seventy"],
       "by": "claude"
      },
      {
       "id": "BT1090",
       "dok": 1,
       "q": "What were the Ten Commandments written on?",
       "answer": "Stone tablets",
       "accept": [
        ["stone", "tablets"],
        ["tablets", "stone"],
        ["tables", "stone"],
        ["stone"],
        ["tablets"]
       ],
       "ref": "Exodus 31:18",
       "choices": ["A leather scroll", "Sheets of papyrus", "Plates of bronze"],
       "by": "claude",
       "groups": ["tablets"]
      },
      {
       "id": "BT1091",
       "dok": 2,
       "q": "What was the last plague on Egypt?",
       "answer": "Death of the firstborn",
       "accept": [
        ["death", "firstborn"],
        ["firstborn"],
        ["first", "born"],
        ["death", "firstborn", "sons"]
       ],
       "ref": "Exodus 11:1-5; 12:29",
       "choices": ["Darkness", "Locusts", "Hail"],
       "by": "claude",
       "groups": ["last-plagues"]
      },
      {
       "id": "BT1092",
       "dok": 2,
       "q": "Which plague came right before the death of the firstborn?",
       "answer": "Darkness",
       "accept": [
        ["darkness"],
        ["dark"]
       ],
       "ref": "Exodus 10:21-23",
       "choices": ["Locusts", "Hail", "Boils"],
       "by": "claude",
       "groups": ["last-plagues"]
      },
      {
       "id": "BT1093",
       "dok": 2,
       "q": "What animals came up out of the river in the second plague?",
       "answer": "Frogs",
       "accept": [
        ["frogs"],
        ["frog"]
       ],
       "ref": "Exodus 8:2-6",
       "choices": ["Locusts", "Gnats", "Flies"],
       "by": "claude"
      },
      {
       "id": "BT1094",
       "dok": 2,
       "q": "What did the Israelites put on their doorframes on the night of the Passover?",
       "answer": "Lamb's blood",
       "accept": [
        ["lamb", "blood"],
        ["blood"],
        ["blood", "lamb"]
       ],
       "ref": "Exodus 12:5-7",
       "choices": ["Olive oil", "A scarlet cord", "Unleavened dough"],
       "by": "claude"
      },
      {
       "id": "BT1095",
       "dok": 2,
       "q": "To what land did Moses flee after he killed an Egyptian?",
       "answer": "Midian",
       "accept": [
        ["midian"]
       ],
       "ref": "Exodus 2:12-15",
       "choices": ["Moab", "Edom", "Canaan"],
       "by": "claude"
      },
      {
       "id": "BT1096",
       "dok": 2,
       "q": "Who was Moses' wife?",
       "answer": "Zipporah",
       "accept": [
        ["zipporah"]
       ],
       "ref": "Exodus 2:21",
       "choices": ["Miriam", "Jochebed", "Rahab"],
       "by": "claude"
      },
      {
       "id": "BT1097",
       "dok": 2,
       "q": "How old was Moses when he died?",
       "answer": "120 years",
       "accept": [
        ["120"]
       ],
       "ref": "Deuteronomy 34:7",
       "choices": ["80 years", "100 years", "110 years"],
       "by": "claude"
      },
      {
       "id": "BT1098",
       "dok": 2,
       "q": "From what mountain did Moses see the promised land before he died?",
       "answer": "Mount Nebo",
       "accept": [
        ["nebo"],
        ["pisgah"]
       ],
       "ref": "Deuteronomy 34:1",
       "choices": ["Mount Sinai", "Mount Carmel", "Mount Hermon"],
       "by": "claude"
      },
      {
       "id": "BT1099",
       "dok": 2,
       "q": "What did Moses lift up on a pole so people bitten by snakes could live?",
       "answer": "A bronze serpent",
       "accept": [
        ["bronze", "serpent"],
        ["bronze", "snake"],
        ["snake"],
        ["serpent"],
        ["brass", "serpent"],
        ["brass", "snake"]
       ],
       "ref": "Numbers 21:8-9",
       "choices": ["A golden calf", "Aaron's staff", "A ram's horn"],
       "by": "claude"
      },
      {
       "id": "BT1100",
       "dok": 2,
       "q": "What bird did God send for Israel to eat in the wilderness?",
       "answer": "Quail",
       "accept": [
        ["quail"],
        ["quails"]
       ],
       "ref": "Exodus 16:13",
       "choices": ["Doves", "Ravens", "Partridges"],
       "by": "claude"
      },
      {
       "id": "BT1101",
       "dok": 2,
       "q": "The spies cut down one cluster of fruit so large that two men carried it on a pole. What fruit was it?",
       "answer": "Grapes",
       "accept": [
        ["grapes"],
        ["grape"]
       ],
       "ref": "Numbers 13:23",
       "choices": ["Dates", "Olives", "Melons"],
       "by": "claude"
      },
      {
       "id": "BT1102",
       "dok": 2,
       "q": "What kind of bread did Israel eat at the first Passover?",
       "answer": "Unleavened bread",
       "accept": [
        ["unleavened", "bread"],
        ["unleavened"],
        ["without", "yeast"],
        ["no", "yeast"],
        ["flat", "bread"],
        ["flatbread"]
       ],
       "ref": "Exodus 12:8",
       "choices": ["Barley loaves", "Honey cakes", "Manna"],
       "by": "claude"
      },
      {
       "id": "BT1103",
       "dok": 2,
       "q": "What did Moses place inside the ark of the covenant?",
       "answer": "The stone tablets",
       "accept": [
        ["stone", "tablets"],
        ["tablets"],
        ["tables"],
        ["ten", "commandments"],
        ["tablets", "stone"],
        ["testimony"],
        ["commandments"]
       ],
       "ref": "Deuteronomy 10:3-5",
       "choices": ["The bronze serpent", "The golden calf", "The priest's robes"],
       "by": "claude",
       "groups": ["tablets"]
      },
      {
       "id": "BT1104",
       "dok": 3,
       "q": "What did Moses name his first son?",
       "answer": "Gershom",
       "accept": [
        ["gershom"]
       ],
       "ref": "Exodus 2:22",
       "choices": ["Eliezer", "Ithamar", "Phinehas"],
       "by": "claude"
      },
      {
       "id": "BT1105",
       "dok": 3,
       "q": "Which two Hebrew midwives refused to kill the baby boys?",
       "answer": "Shiphrah and Puah",
       "accept": [
        ["shiphrah", "puah"]
       ],
       "ref": "Exodus 1:15-17",
       "choices": ["Adah and Zillah", "Orpah and Ruth", "Bilhah and Zilpah"],
       "by": "claude"
      },
      {
       "id": "BT1106",
       "dok": 3,
       "q": "Which two men prophesied in the camp when the Spirit rested on the elders?",
       "answer": "Eldad and Medad",
       "accept": [
        ["eldad", "medad"]
       ],
       "ref": "Numbers 11:26",
       "choices": ["Nadab and Abihu", "Dathan and Abiram", "Caleb and Joshua"],
       "by": "claude"
      },
      {
       "id": "BT1107",
       "dok": 3,
       "q": "Which Levite led a rebellion against Moses and Aaron?",
       "answer": "Korah",
       "accept": [
        ["korah"]
       ],
       "ref": "Numbers 16:1-3",
       "choices": ["Zimri", "Achan", "Kohath"],
       "by": "claude"
      },
      {
       "id": "BT1108",
       "dok": 3,
       "q": "Who helped Aaron hold up Moses' hands during the battle with Amalek?",
       "answer": "Hur",
       "accept": [
        ["hur"]
       ],
       "ref": "Exodus 17:12",
       "choices": ["Caleb", "Eleazar", "Jethro"],
       "by": "claude"
      },
      {
       "id": "BT1109",
       "dok": 3,
       "q": "At what place did God make bitter water sweet?",
       "answer": "Marah",
       "accept": [
        ["marah"]
       ],
       "ref": "Exodus 15:23-25",
       "choices": ["Elim", "Meribah", "Rephidim"],
       "by": "claude"
      },
      {
       "id": "BT1110",
       "dok": 3,
       "q": "How many springs of water did Israel find at Elim?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Exodus 15:27",
       "choices": ["Three", "Seven", "Seventy"],
       "by": "claude"
      },
      {
       "id": "BT1111",
       "dok": 3,
       "q": "What wood was used to build the ark of the covenant?",
       "answer": "Acacia",
       "accept": [
        ["acacia"],
        ["acacia", "wood"],
        ["shittim"],
        ["shittim", "wood"]
       ],
       "ref": "Exodus 25:10",
       "choices": ["Cedar", "Cypress", "Olive"],
       "by": "claude",
       "note": "The King James Version calls it shittim wood."
      },
      {
       "id": "BT1112",
       "dok": 3,
       "q": "How many stones were set in the high priest's breastpiece?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Exodus 28:15-21",
       "choices": ["Seven", "Ten", "Twenty-four"],
       "by": "claude"
      },
      {
       "id": "BT1113",
       "dok": 3,
       "q": "Whose five daughters asked Moses for a share of the land?",
       "answer": "Zelophehad",
       "accept": [
        ["zelophehad"],
        ["zelophehads"]
       ],
       "ref": "Numbers 27:1-7",
       "choices": ["Jephunneh", "Korah", "Amram"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-conquest",
     "title": "Joshua, Judges and Ruth",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0081",
       "dok": 1,
       "q": "Who succeeded Moses as leader of Israel?",
       "answer": "Joshua",
       "accept": [
        ["joshua"]
       ],
       "ref": "Joshua 1:1-2",
       "choices": ["Caleb", "Aaron", "Samuel"],
       "groups": ["joshua"]
      },
      {
       "id": "BT0085",
       "dok": 1,
       "q": "What city's walls fell after Israel marched around them?",
       "answer": "Jericho",
       "accept": [
        ["jericho"]
       ],
       "ref": "Joshua 6:20",
       "choices": ["Ai", "Jerusalem", "Bethel"],
       "groups": ["jericho"]
      },
      {
       "id": "BT0089",
       "dok": 1,
       "q": "Who hid Israelite spies in Jericho?",
       "answer": "Rahab",
       "accept": [
        ["rahab"]
       ],
       "ref": "Joshua 2:1-6",
       "choices": ["Ruth", "Deborah", "Jael"],
       "groups": ["jericho"]
      },
      {
       "id": "BT0093",
       "dok": 1,
       "q": "Who was the strong judge whose hair was cut?",
       "answer": "Samson",
       "accept": [
        ["samson"]
       ],
       "ref": "Judges 16:17-19",
       "choices": ["Gideon", "Jephthah", "Ehud"],
       "groups": ["samson", "p0093-1118"]
      },
      {
       "id": "BT0097",
       "dok": 1,
       "q": "Who was Samson's betrayer?",
       "answer": "Delilah",
       "accept": [
        ["delilah"]
       ],
       "ref": "Judges 16:18-19",
       "choices": ["Jezebel", "Bathsheba", "Jael"],
       "groups": ["samson"]
      },
      {
       "id": "BT0101",
       "dok": 1,
       "q": "Who was the female judge and prophetess in Judges 4?",
       "answer": "Deborah",
       "accept": [
        ["deborah"]
       ],
       "ref": "Judges 4:4",
       "choices": ["Miriam", "Huldah", "Esther"],
       "groups": ["p0101-1143"]
      },
      {
       "id": "BT0105",
       "dok": 1,
       "q": "Who defeated Midian with a reduced army of 300?",
       "answer": "Gideon",
       "accept": [
        ["gideon"]
       ],
       "ref": "Judges 7:7",
       "choices": ["Samson", "Joshua", "Barak"],
       "groups": ["p0105-1134"]
      },
      {
       "id": "BT0109",
       "dok": 1,
       "q": "Who was Ruth's mother-in-law?",
       "answer": "Naomi",
       "accept": [
        ["naomi"]
       ],
       "ref": "Ruth 1:3-5",
       "choices": ["Orpah", "Hannah", "Rachel"],
       "groups": ["p0109-1135"]
      },
      {
       "id": "BT0113",
       "dok": 1,
       "q": "Who married Ruth in Bethlehem?",
       "answer": "Boaz",
       "accept": [
        ["boaz"]
       ],
       "ref": "Ruth 4:13",
       "choices": ["Elimelech", "Jesse", "Obed"]
      },
      {
       "id": "BT0449",
       "dok": 2,
       "q": "Who was Moses' successor's father?",
       "answer": "Nun",
       "accept": [
        ["nun"]
       ],
       "ref": "Joshua 1:1",
       "choices": ["Jephunneh", "Amram", "Jesse"]
      },
      {
       "id": "BT0453",
       "dok": 2,
       "q": "Who led Israel across the Jordan River?",
       "answer": "Joshua",
       "accept": [
        ["joshua"]
       ],
       "ref": "Joshua 3:14-17",
       "choices": ["Moses", "Caleb", "Gideon"],
       "groups": ["joshua", "p0453-1114"]
      },
      {
       "id": "BT0457",
       "dok": 2,
       "q": "Which woman killed Sisera with a tent peg?",
       "answer": "Jael",
       "accept": [
        ["jael"]
       ],
       "ref": "Judges 4:21",
       "choices": ["Deborah", "Delilah", "Rahab"]
      },
      {
       "id": "BT0461",
       "dok": 2,
       "q": "Which judge made a rash vow concerning his daughter?",
       "answer": "Jephthah",
       "accept": [
        ["jephthah"]
       ],
       "ref": "Judges 11:30-39",
       "choices": ["Gideon", "Samson", "Eli"],
       "note": "Readers disagree on whether Jephthah sacrificed his daughter or gave her to lifelong service."
      },
      {
       "id": "BT0817",
       "dok": 3,
       "q": "Who was Rahab's husband in Matthew's genealogy?",
       "answer": "Salmon",
       "accept": [
        ["salmon"],
        ["salma"]
       ],
       "ref": "Matthew 1:5",
       "choices": ["Boaz", "Obed", "Nahshon"],
       "groups": ["salmon"],
       "note": "Most readers take the Rahab in this genealogy to be Rahab of Jericho."
      },
      {
       "id": "BT0821",
       "dok": 3,
       "q": "Which judge was left-handed and killed Eglon?",
       "answer": "Ehud",
       "accept": [
        ["ehud"]
       ],
       "ref": "Judges 3:15-21",
       "choices": ["Othniel", "Shamgar", "Gideon"],
       "groups": ["p0821-1141"]
      },
      {
       "id": "BT0825",
       "dok": 3,
       "q": "Which judge killed 600 Philistines with an oxgoad?",
       "answer": "Shamgar",
       "accept": [
        ["shamgar"]
       ],
       "ref": "Judges 3:31",
       "choices": ["Samson", "Ehud", "Othniel"],
       "note": "The text does not call Shamgar a judge, but it lists him among those who saved Israel."
      },
      {
       "id": "BT0829",
       "dok": 3,
       "q": "Who was Gideon's father?",
       "answer": "Joash",
       "accept": [
        ["joash"]
       ],
       "ref": "Judges 6:11",
       "choices": ["Manoah", "Jesse", "Kish"]
      },
      {
       "id": "BT0833",
       "dok": 3,
       "q": "What other name was given to Gideon after he tore down Baal's altar?",
       "answer": "Jerubbaal",
       "accept": [
        ["jerubbaal"],
        ["jerub", "baal"],
        ["jerubaal"]
       ],
       "ref": "Judges 6:32",
       "choices": ["Jedidiah", "Abimelech", "Barak"]
      },
      {
       "id": "BT0837",
       "dok": 3,
       "q": "Who was Ruth's first husband?",
       "answer": "Mahlon",
       "accept": [
        ["mahlon"]
       ],
       "ref": "Ruth 4:10",
       "choices": ["Chilion", "Elimelech", "Boaz"]
      },
      {
       "id": "BT0841",
       "dok": 3,
       "q": "Who was Boaz's father in Matthew's genealogy?",
       "answer": "Salmon",
       "accept": [
        ["salmon"],
        ["salma"]
       ],
       "ref": "Matthew 1:5",
       "choices": ["Obed", "Jesse", "Nahshon"],
       "groups": ["salmon"]
      },
      {
       "id": "BT0845",
       "dok": 3,
       "q": "Who was the mother of Obed?",
       "answer": "Ruth",
       "accept": [
        ["ruth"]
       ],
       "ref": "Ruth 4:13-17",
       "choices": ["Naomi", "Rahab", "Orpah"],
       "groups": ["p0845-1150"]
      },
      {
       "id": "BT1114",
       "dok": 1,
       "q": "What river did Israel cross to enter the promised land?",
       "answer": "The Jordan",
       "accept": [
        ["jordan"]
       ],
       "ref": "Joshua 3:14-17",
       "choices": ["The Nile", "The Euphrates", "The Tigris"],
       "by": "claude",
       "groups": ["p0453-1114"]
      },
      {
       "id": "BT1115",
       "dok": 1,
       "q": "For how many days did Israel march around Jericho?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"],
        ["seven", "days"]
       ],
       "ref": "Joshua 6:3-4",
       "choices": ["Three", "Ten", "Forty"],
       "by": "claude"
      },
      {
       "id": "BT1116",
       "dok": 1,
       "q": "What instruments did the priests blow as Israel marched around Jericho?",
       "answer": "Trumpets",
       "accept": [
        ["trumpets"],
        ["rams", "horns"],
        ["horns"],
        ["trumpet"],
        ["ram", "horns"],
        ["shofars"]
       ],
       "ref": "Joshua 6:4",
       "choices": ["Flutes", "Whistles", "Pipes"],
       "by": "claude"
      },
      {
       "id": "BT1117",
       "dok": 1,
       "q": "What did Rahab tie in her window so her family would be safe?",
       "answer": "A scarlet cord",
       "accept": [
        ["scarlet", "cord"],
        ["red", "cord"],
        ["scarlet", "thread"],
        ["cord"],
        ["red", "rope"],
        ["scarlet", "rope"],
        ["rope"],
        ["scarlet"]
       ],
       "ref": "Joshua 2:18",
       "choices": ["A white cloth", "An oil lamp", "An olive branch"],
       "by": "claude"
      },
      {
       "id": "BT1118",
       "dok": 1,
       "q": "What did Samson say would take away his strength if it were cut?",
       "answer": "His hair",
       "accept": [
        ["his", "hair"],
        ["hair"],
        ["hair", "head"]
       ],
       "ref": "Judges 16:17",
       "choices": ["His beard", "His fingernails", "His robe"],
       "by": "claude",
       "groups": ["p0093-1118"]
      },
      {
       "id": "BT1119",
       "dok": 1,
       "q": "What people captured Samson?",
       "answer": "The Philistines",
       "accept": [
        ["philistines"],
        ["philistine"]
       ],
       "ref": "Judges 16:21",
       "choices": ["The Moabites", "The Midianites", "The Amalekites"],
       "by": "claude"
      },
      {
       "id": "BT1120",
       "dok": 1,
       "q": "What did Ruth gather in the field of Boaz?",
       "answer": "Grain",
       "accept": [
        ["grain"],
        ["barley"],
        ["wheat"],
        ["barley", "wheat"],
        ["leftover", "grain"],
        ["corn"]
       ],
       "ref": "Ruth 2:2-3,17",
       "choices": ["Grapes", "Figs", "Olives"],
       "by": "claude"
      },
      {
       "id": "BT1121",
       "dok": 1,
       "q": "What country was Ruth from?",
       "answer": "Moab",
       "accept": [
        ["moab"]
       ],
       "ref": "Ruth 1:4,22",
       "choices": ["Egypt", "Edom", "Babylon"],
       "by": "claude",
       "groups": ["p1121-1135"]
      },
      {
       "id": "BT1122",
       "dok": 1,
       "q": "What did Gideon leave outside overnight as a test of God's promise?",
       "answer": "A fleece",
       "accept": [
        ["fleece"],
        ["wool"],
        ["fleece", "wool"],
        ["sheepskin"]
       ],
       "ref": "Judges 6:36-40",
       "choices": ["A bowl of grain", "A cloak", "A staff"],
       "by": "claude"
      },
      {
       "id": "BT1123",
       "dok": 1,
       "q": "What stood still in the sky while Joshua fought a battle?",
       "answer": "The sun",
       "accept": [
        ["sun"],
        ["sun", "moon"],
        ["moon", "sun"]
       ],
       "ref": "Joshua 10:12-13",
       "choices": ["The morning star", "A rainbow", "A pillar of cloud"],
       "by": "claude"
      },
      {
       "id": "BT1124",
       "dok": 2,
       "q": "What small city defeated Israel right after the victory at Jericho?",
       "answer": "Ai",
       "accept": [
        ["ai"]
       ],
       "ref": "Joshua 7:2-5",
       "choices": ["Hebron", "Gibeon", "Bethel"],
       "by": "claude",
       "groups": ["ai"]
      },
      {
       "id": "BT1125",
       "dok": 2,
       "q": "Who stole treasure from Jericho and brought trouble on Israel?",
       "answer": "Achan",
       "accept": [
        ["achan"],
        ["achar"]
       ],
       "ref": "Joshua 7:18-21",
       "choices": ["Caleb", "Korah", "Othniel"],
       "by": "claude",
       "groups": ["ai"]
      },
      {
       "id": "BT1126",
       "dok": 2,
       "q": "Who tricked Joshua with worn-out clothes and moldy bread?",
       "answer": "The Gibeonites",
       "accept": [
        ["gibeonites"],
        ["gibeonite"],
        ["gibeon"],
        ["people", "gibeon"],
        ["hivites"]
       ],
       "ref": "Joshua 9:3-15",
       "choices": ["The Moabites", "The Philistines", "The Midianites"],
       "by": "claude"
      },
      {
       "id": "BT1127",
       "dok": 2,
       "q": "How many stones did Israel take from the Jordan as a memorial?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Joshua 4:20",
       "choices": ["Seven", "Ten", "Forty"],
       "by": "claude"
      },
      {
       "id": "BT1128",
       "dok": 2,
       "q": "What city did Joshua give to Caleb?",
       "answer": "Hebron",
       "accept": [
        ["hebron"]
       ],
       "ref": "Joshua 14:13-14",
       "choices": ["Shechem", "Jericho", "Bethel"],
       "by": "claude"
      },
      {
       "id": "BT1129",
       "dok": 2,
       "q": "What did Samson find inside the body of the lion he had killed?",
       "answer": "Honey",
       "accept": [
        ["honey"],
        ["bees", "honey"],
        ["bees"],
        ["honey", "bees"]
       ],
       "ref": "Judges 14:8",
       "choices": ["Locusts", "Water", "Figs"],
       "by": "claude"
      },
      {
       "id": "BT1130",
       "dok": 2,
       "q": "What did Samson use to strike down a thousand Philistines?",
       "answer": "The jawbone of a donkey",
       "accept": [
        ["jawbone", "donkey"],
        ["jawbone"],
        ["jaw", "bone"],
        ["donkey", "jawbone"]
       ],
       "ref": "Judges 15:15",
       "choices": ["An oxgoad", "A bronze spear", "A tent peg"],
       "by": "claude"
      },
      {
       "id": "BT1131",
       "dok": 2,
       "q": "What animals did Samson tie together by their tails?",
       "answer": "Foxes",
       "accept": [
        ["foxes"],
        ["fox"],
        ["jackals"]
       ],
       "ref": "Judges 15:4",
       "choices": ["Donkeys", "Lions", "Goats"],
       "by": "claude"
      },
      {
       "id": "BT1132",
       "dok": 2,
       "q": "Who led Israel's army with Deborah?",
       "answer": "Barak",
       "accept": [
        ["barak"]
       ],
       "ref": "Judges 4:6-10",
       "choices": ["Gideon", "Sisera", "Ehud"],
       "by": "claude"
      },
      {
       "id": "BT1133",
       "dok": 2,
       "q": "What did Gideon's men hide inside their empty jars?",
       "answer": "Torches",
       "accept": [
        ["torches"],
        ["torch"],
        ["lamps"],
        ["lamp"],
        ["fire"]
       ],
       "ref": "Judges 7:16",
       "choices": ["Swords", "Oil", "Stones"],
       "by": "claude"
      },
      {
       "id": "BT1134",
       "dok": 2,
       "q": "What did God have Gideon watch to choose his 300 men?",
       "answer": "How they drank water",
       "accept": [
        ["how", "they", "drank", "water"],
        ["drinking"],
        ["drank"],
        ["drinking", "water"],
        ["lapped", "water"],
        ["lapping", "water"],
        ["lapped"],
        ["how", "they", "drank"]
       ],
       "ref": "Judges 7:5-7",
       "choices": ["How well they used a sword", "How fast they crossed the river", "How long they could fast"],
       "by": "claude",
       "groups": ["p0105-1134"]
      },
      {
       "id": "BT1135",
       "dok": 2,
       "q": "Which daughter-in-law of Naomi went back to Moab?",
       "answer": "Orpah",
       "accept": [
        ["orpah"]
       ],
       "ref": "Ruth 1:4,14-15",
       "choices": ["Ruth", "Rahab", "Peninnah"],
       "by": "claude",
       "groups": ["p0109-1135", "p1121-1135"]
      },
      {
       "id": "BT1136",
       "dok": 2,
       "q": "Who was Naomi's husband?",
       "answer": "Elimelech",
       "accept": [
        ["elimelech"]
       ],
       "ref": "Ruth 1:2",
       "choices": ["Boaz", "Mahlon", "Chilion"],
       "by": "claude"
      },
      {
       "id": "BT1137",
       "dok": 2,
       "q": "What name did Naomi ask to be called in her grief?",
       "answer": "Mara",
       "accept": [
        ["mara"],
        ["marah"]
       ],
       "ref": "Ruth 1:20",
       "choices": ["Hannah", "Tamar", "Adah"],
       "by": "claude"
      },
      {
       "id": "BT1138",
       "dok": 2,
       "q": "What did a man take off to seal the agreement with Boaz?",
       "answer": "His sandal",
       "accept": [
        ["his", "sandal"],
        ["shoe"],
        ["sandal"],
        ["sandals"]
       ],
       "ref": "Ruth 4:7-8",
       "choices": ["His belt", "His cloak", "His ring"],
       "by": "claude"
      },
      {
       "id": "BT1139",
       "dok": 3,
       "q": "Which Canaanite king had Sisera as the commander of his army?",
       "answer": "Jabin",
       "accept": [
        ["jabin"]
       ],
       "ref": "Judges 4:2",
       "choices": ["Eglon", "Og", "Adoni-bezek"],
       "by": "claude"
      },
      {
       "id": "BT1140",
       "dok": 3,
       "q": "Who was Samson's father?",
       "answer": "Manoah",
       "accept": [
        ["manoah"]
       ],
       "ref": "Judges 13:2-24",
       "choices": ["Elkanah", "Jephunneh", "Gilead"],
       "by": "claude"
      },
      {
       "id": "BT1141",
       "dok": 3,
       "q": "Which king of Moab did Ehud kill?",
       "answer": "Eglon",
       "accept": [
        ["eglon"]
       ],
       "ref": "Judges 3:15-21",
       "choices": ["Balak", "Mesha", "Jabin"],
       "by": "claude",
       "groups": ["p0821-1141"]
      },
      {
       "id": "BT1142",
       "dok": 3,
       "q": "Which son of Kenaz was the first judge named in the book of Judges?",
       "answer": "Othniel",
       "accept": [
        ["othniel"]
       ],
       "ref": "Judges 3:9",
       "choices": ["Ehud", "Shamgar", "Tola"],
       "by": "claude"
      },
      {
       "id": "BT1143",
       "dok": 3,
       "q": "Who was Deborah's husband?",
       "answer": "Lappidoth",
       "accept": [
        ["lappidoth"],
        ["lapidoth"]
       ],
       "ref": "Judges 4:4",
       "choices": ["Barak", "Heber", "Manoah"],
       "by": "claude",
       "groups": ["p0101-1143"]
      },
      {
       "id": "BT1144",
       "dok": 3,
       "q": "Who was Jael's husband?",
       "answer": "Heber",
       "accept": [
        ["heber"],
        ["heber", "kenite"]
       ],
       "ref": "Judges 4:17",
       "choices": ["Lappidoth", "Barak", "Hobab"],
       "by": "claude"
      },
      {
       "id": "BT1145",
       "dok": 3,
       "q": "Which son of Gideon killed his brothers and made himself king?",
       "answer": "Abimelech",
       "accept": [
        ["abimelech"]
       ],
       "ref": "Judges 9:1-6",
       "choices": ["Jotham", "Jether", "Gaal"],
       "by": "claude"
      },
      {
       "id": "BT1146",
       "dok": 3,
       "q": "Who told the story of the trees that went looking for a king?",
       "answer": "Jotham",
       "accept": [
        ["jotham"]
       ],
       "ref": "Judges 9:7-15",
       "choices": ["Abimelech", "Samuel", "Gideon"],
       "by": "claude"
      },
      {
       "id": "BT1147",
       "dok": 3,
       "q": "What word did the men of Gilead use to test people crossing the Jordan?",
       "answer": "Shibboleth",
       "accept": [
        ["shibboleth"]
       ],
       "ref": "Judges 12:5-6",
       "choices": ["Selah", "Hosanna", "Ebenezer"],
       "by": "claude"
      },
      {
       "id": "BT1148",
       "dok": 3,
       "q": "Which judge had thirty sons who rode thirty donkeys?",
       "answer": "Jair",
       "accept": [
        ["jair"]
       ],
       "ref": "Judges 10:3-4",
       "choices": ["Tola", "Ibzan", "Elon"],
       "by": "claude"
      },
      {
       "id": "BT1149",
       "dok": 3,
       "q": "Which king of Jerusalem led five kings against Gibeon?",
       "answer": "Adoni-zedek",
       "accept": [
        ["adonizedek"],
        ["adoni", "zedek"],
        ["adonizedec"]
       ],
       "ref": "Joshua 10:1-5",
       "choices": ["Adoni-bezek", "Melchizedek", "Hoham"],
       "by": "claude"
      },
      {
       "id": "BT1150",
       "dok": 3,
       "q": "Which son of Obed was the grandson of Ruth and Boaz?",
       "answer": "Jesse",
       "accept": [
        ["jesse"]
       ],
       "ref": "Ruth 4:17-22",
       "choices": ["David", "Salmon", "Perez"],
       "by": "claude",
       "groups": ["p0845-1150"]
      }
     ]
    },
    {
     "id": "ot-samuel",
     "title": "Samuel, Saul and David",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0117",
       "dok": 1,
       "q": "Who was the mother of Samuel?",
       "answer": "Hannah",
       "accept": [
        ["hannah"]
       ],
       "ref": "1 Samuel 1:20",
       "choices": ["Peninnah", "Naomi", "Elizabeth"]
      },
      {
       "id": "BT0121",
       "dok": 1,
       "q": "Who was Israel's first king?",
       "answer": "Saul",
       "accept": [
        ["saul"]
       ],
       "ref": "1 Samuel 10:1; 11:15",
       "choices": ["David", "Solomon", "Samuel"]
      },
      {
       "id": "BT0125",
       "dok": 1,
       "q": "Who defeated Goliath?",
       "answer": "David",
       "accept": [
        ["david"]
       ],
       "ref": "1 Samuel 17:49-50",
       "choices": ["Saul", "Jonathan", "Samson"],
       "groups": ["goliath"],
       "note": "2 Samuel 21:19 credits Elhanan with killing Goliath in some translations."
      },
      {
       "id": "BT0129",
       "dok": 1,
       "q": "What weapon did David use against Goliath?",
       "answer": "Sling and stone",
       "accept": [
        ["sling"],
        ["slingshot"],
        ["stone"],
        ["stones"],
        ["rock"]
       ],
       "ref": "1 Samuel 17:49",
       "choices": ["Sword and shield", "Bow and arrow", "Spear"],
       "groups": ["goliath"]
      },
      {
       "id": "BT0133",
       "dok": 1,
       "q": "Who was David's close friend and Saul's son?",
       "answer": "Jonathan",
       "accept": [
        ["jonathan"]
       ],
       "ref": "1 Samuel 18:1-3",
       "choices": ["Absalom", "Solomon", "Joab"]
      },
      {
       "id": "BT0377",
       "dok": 1,
       "q": "What city was David's capital?",
       "answer": "Jerusalem",
       "accept": [
        ["jerusalem"]
       ],
       "ref": "2 Samuel 5:6-9",
       "choices": ["Bethlehem", "Samaria", "Jericho"]
      },
      {
       "id": "BT0389",
       "dok": 1,
       "q": "Who was the giant defeated by David?",
       "answer": "Goliath",
       "accept": [
        ["goliath"]
       ],
       "ref": "1 Samuel 17:4,49-50",
       "choices": ["Og", "Sisera", "Ishbi-benob"],
       "groups": ["goliath", "p0389-1154", "p0389-1172"],
       "note": "2 Samuel 21:19 credits Elhanan with killing Goliath in some translations."
      },
      {
       "id": "BT0465",
       "dok": 2,
       "q": "Who was Samuel's mentor at the sanctuary?",
       "answer": "Eli",
       "accept": [
        ["eli"]
       ],
       "ref": "1 Samuel 3:1-9",
       "choices": ["Nathan", "Saul", "Ahimelech"]
      },
      {
       "id": "BT0469",
       "dok": 2,
       "q": "Who anointed David while Saul was king?",
       "answer": "Samuel",
       "accept": [
        ["samuel"]
       ],
       "ref": "1 Samuel 16:12-13",
       "choices": ["Nathan", "Eli", "Zadok"]
      },
      {
       "id": "BT0473",
       "dok": 2,
       "q": "Who was David's father?",
       "answer": "Jesse",
       "accept": [
        ["jesse"]
       ],
       "ref": "1 Samuel 16:1",
       "choices": ["Obed", "Boaz", "Saul"]
      },
      {
       "id": "BT0477",
       "dok": 2,
       "q": "Which son of David rebelled and died after his hair caught in a tree?",
       "answer": "Absalom",
       "accept": [
        ["absalom"]
       ],
       "ref": "2 Samuel 18:9-15",
       "choices": ["Amnon", "Adonijah", "Solomon"]
      },
      {
       "id": "BT0481",
       "dok": 2,
       "q": "Which prophet confronted David over Bathsheba?",
       "answer": "Nathan",
       "accept": [
        ["nathan"]
       ],
       "ref": "2 Samuel 12:1-7",
       "choices": ["Samuel", "Elijah", "Isaiah"]
      },
      {
       "id": "BT0485",
       "dok": 2,
       "q": "Who was Bathsheba's husband before David?",
       "answer": "Uriah the Hittite",
       "accept": [
        ["uriah"]
       ],
       "ref": "2 Samuel 11:3",
       "choices": ["Joab", "Nabal", "Abner"],
       "groups": ["p0485-1159"]
      },
      {
       "id": "BT0609",
       "dok": 2,
       "q": "Who was the father of Solomon?",
       "answer": "David",
       "accept": [
        ["david"]
       ],
       "ref": "2 Samuel 12:24",
       "choices": ["Saul", "Jesse", "Nathan"],
       "groups": ["solomon-david"]
      },
      {
       "id": "BT0849",
       "dok": 3,
       "q": "Who was Saul's father?",
       "answer": "Kish",
       "accept": [
        ["kish"]
       ],
       "ref": "1 Samuel 9:1-2",
       "choices": ["Ner", "Abner", "Jesse"]
      },
      {
       "id": "BT0853",
       "dok": 3,
       "q": "Who was the priest killed along with the priests at Nob by Saul's order?",
       "answer": "Ahimelech",
       "accept": [
        ["ahimelech"]
       ],
       "ref": "1 Samuel 22:11-19",
       "choices": ["Abiathar", "Eli", "Zadok"]
      },
      {
       "id": "BT0857",
       "dok": 3,
       "q": "Which priest escaped the massacre at Nob and joined David?",
       "answer": "Abiathar",
       "accept": [
        ["abiathar"]
       ],
       "ref": "1 Samuel 22:20",
       "choices": ["Ahimelech", "Zadok", "Doeg"]
      },
      {
       "id": "BT0861",
       "dok": 3,
       "q": "Who was Jonathan's son who ate at David's table?",
       "answer": "Mephibosheth",
       "accept": [
        ["mephibosheth"],
        ["merib", "baal"],
        ["meribbaal"]
       ],
       "ref": "2 Samuel 9:6-13",
       "choices": ["Ishbosheth", "Ziba", "Abner"],
       "note": "1 Chronicles calls him Merib-baal."
      },
      {
       "id": "BT0865",
       "dok": 3,
       "q": "Who was Absalom's sister assaulted by Amnon?",
       "answer": "Tamar",
       "accept": [
        ["tamar"]
       ],
       "ref": "2 Samuel 13:1-14",
       "choices": ["Michal", "Abigail", "Bathsheba"]
      },
      {
       "id": "BT0869",
       "dok": 3,
       "q": "Who was the commander of David's army who killed Absalom?",
       "answer": "Joab",
       "accept": [
        ["joab"]
       ],
       "ref": "2 Samuel 18:14-15",
       "choices": ["Abner", "Abishai", "Amasa"],
       "note": "Joab struck Absalom first, and his armor bearers finished the killing."
      },
      {
       "id": "BT0873",
       "dok": 3,
       "q": "Who was Solomon's mother?",
       "answer": "Bathsheba",
       "accept": [
        ["bathsheba"],
        ["bath", "sheba"],
        ["bathshua"]
       ],
       "ref": "2 Samuel 12:24",
       "choices": ["Abigail", "Michal", "Haggith"]
      },
      {
       "id": "BT1151",
       "dok": 1,
       "q": "What was David's job before he fought Goliath?",
       "answer": "Shepherd",
       "accept": [
        ["shepherd"],
        ["sheep"],
        ["keeping", "sheep"],
        ["tending", "sheep"]
       ],
       "ref": "1 Samuel 16:11",
       "choices": ["Fisherman", "Carpenter", "Potter"],
       "by": "claude"
      },
      {
       "id": "BT1152",
       "dok": 1,
       "q": "What instrument did David play to calm King Saul?",
       "answer": "The harp",
       "accept": [
        ["harp"],
        ["lyre"]
       ],
       "ref": "1 Samuel 16:23",
       "choices": ["The flute", "The trumpet", "The drum"],
       "by": "claude"
      },
      {
       "id": "BT1153",
       "dok": 1,
       "q": "How many smooth stones did David take from the stream?",
       "answer": "Five",
       "accept": [
        ["five"],
        ["5"]
       ],
       "ref": "1 Samuel 17:40",
       "choices": ["One", "Three", "Seven"],
       "by": "claude"
      },
      {
       "id": "BT1154",
       "dok": 1,
       "q": "What people did Goliath fight for?",
       "answer": "The Philistines",
       "accept": [
        ["philistines"],
        ["philistine"]
       ],
       "ref": "1 Samuel 17:4,23",
       "choices": ["The Moabites", "The Amalekites", "The Ammonites"],
       "by": "claude",
       "groups": ["p0389-1154"]
      },
      {
       "id": "BT1155",
       "dok": 1,
       "q": "Who was calling Samuel's name in the night?",
       "answer": "God",
       "accept": [
        ["god"],
        ["lord"]
       ],
       "ref": "1 Samuel 3:4-10",
       "choices": ["Eli", "Hannah", "Saul"],
       "by": "claude"
      },
      {
       "id": "BT1156",
       "dok": 1,
       "q": "What was David's hometown?",
       "answer": "Bethlehem",
       "accept": [
        ["bethlehem"]
       ],
       "ref": "1 Samuel 17:12",
       "choices": ["Nazareth", "Hebron", "Jericho"],
       "by": "claude"
      },
      {
       "id": "BT1157",
       "dok": 1,
       "q": "Which king threw a spear at David?",
       "answer": "Saul",
       "accept": [
        ["saul"]
       ],
       "ref": "1 Samuel 18:10-11",
       "choices": ["Solomon", "Ahab", "Achish"],
       "by": "claude"
      },
      {
       "id": "BT1158",
       "dok": 1,
       "q": "What did David bring to Jerusalem while he danced with all his might?",
       "answer": "The ark of the covenant",
       "accept": [
        ["ark", "covenant"],
        ["ark"],
        ["ark", "god"],
        ["ark", "lord"]
       ],
       "ref": "2 Samuel 6:12-16",
       "choices": ["The bronze altar", "Goliath's sword", "The golden lampstand"],
       "by": "claude"
      },
      {
       "id": "BT1159",
       "dok": 1,
       "q": "Which woman did David see bathing from his roof?",
       "answer": "Bathsheba",
       "accept": [
        ["bathsheba"]
       ],
       "ref": "2 Samuel 11:2-3",
       "choices": ["Abigail", "Michal", "Tamar"],
       "by": "claude",
       "groups": ["p0485-1159"]
      },
      {
       "id": "BT1160",
       "dok": 1,
       "q": "What did Hannah pray for?",
       "answer": "A son",
       "accept": [
        ["son"],
        ["child"],
        ["baby"],
        ["boy"]
       ],
       "ref": "1 Samuel 1:11",
       "choices": ["A husband", "A good harvest", "Healing for her husband"],
       "by": "claude"
      },
      {
       "id": "BT1161",
       "dok": 1,
       "q": "What did the people of Israel ask Samuel to give them?",
       "answer": "A king",
       "accept": [
        ["king"]
       ],
       "ref": "1 Samuel 8:5",
       "choices": ["A temple", "A high priest", "A new law"],
       "by": "claude"
      },
      {
       "id": "BT1162",
       "dok": 2,
       "q": "What tribe did King Saul come from?",
       "answer": "Benjamin",
       "accept": [
        ["benjamin"]
       ],
       "ref": "1 Samuel 9:21",
       "choices": ["Judah", "Levi", "Ephraim"],
       "by": "claude"
      },
      {
       "id": "BT1163",
       "dok": 2,
       "q": "What was Saul looking for when he first met Samuel?",
       "answer": "Lost donkeys",
       "accept": [
        ["lost", "donkeys"],
        ["donkeys"],
        ["donkey"],
        ["asses"]
       ],
       "ref": "1 Samuel 9:3-20",
       "choices": ["Lost sheep", "A wife", "A missing brother"],
       "by": "claude"
      },
      {
       "id": "BT1164",
       "dok": 2,
       "q": "Which widow of Nabal married David?",
       "answer": "Abigail",
       "accept": [
        ["abigail"]
       ],
       "ref": "1 Samuel 25:39-42",
       "choices": ["Michal", "Ahinoam", "Bathsheba"],
       "by": "claude"
      },
      {
       "id": "BT1165",
       "dok": 2,
       "q": "Which daughter of Saul did David marry?",
       "answer": "Michal",
       "accept": [
        ["michal"]
       ],
       "ref": "1 Samuel 18:27",
       "choices": ["Merab", "Abigail", "Rizpah"],
       "by": "claude"
      },
      {
       "id": "BT1166",
       "dok": 2,
       "q": "What did David secretly cut off when Saul was in the cave?",
       "answer": "A corner of his robe",
       "accept": [
        ["corner", "his", "robe"],
        ["robe"],
        ["piece", "robe"],
        ["corner", "robe"],
        ["cloak"],
        ["skirt"],
        ["hem"],
        ["garment"]
       ],
       "ref": "1 Samuel 24:4",
       "choices": ["A lock of his hair", "The strap of his sandal", "The end of his belt"],
       "by": "claude"
      },
      {
       "id": "BT1167",
       "dok": 2,
       "q": "In what city did David first rule as king of Judah?",
       "answer": "Hebron",
       "accept": [
        ["hebron"]
       ],
       "ref": "2 Samuel 2:1-4,11",
       "choices": ["Jerusalem", "Gibeah", "Bethlehem"],
       "by": "claude"
      },
      {
       "id": "BT1168",
       "dok": 2,
       "q": "How many years did David reign in all?",
       "answer": "Forty years",
       "accept": [
        ["forty"],
        ["40"]
       ],
       "ref": "2 Samuel 5:4",
       "choices": ["Seven years", "Twenty years", "Thirty-three years"],
       "by": "claude"
      },
      {
       "id": "BT1169",
       "dok": 2,
       "q": "What did Saul fall on to end his life?",
       "answer": "His sword",
       "accept": [
        ["his", "sword"],
        ["sword"]
       ],
       "ref": "1 Samuel 31:4",
       "choices": ["His spear", "A tent peg", "A Philistine arrow"],
       "by": "claude"
      },
      {
       "id": "BT1170",
       "dok": 2,
       "q": "What people captured the ark in the days of Eli?",
       "answer": "The Philistines",
       "accept": [
        ["philistines"],
        ["philistine"]
       ],
       "ref": "1 Samuel 4:10-11",
       "choices": ["The Arameans", "The Moabites", "The Babylonians"],
       "by": "claude"
      },
      {
       "id": "BT1171",
       "dok": 2,
       "q": "Which two sons of Eli were wicked priests?",
       "answer": "Hophni and Phinehas",
       "accept": [
        ["hophni", "phinehas"]
       ],
       "ref": "1 Samuel 1:3; 2:12",
       "choices": ["Nadab and Abihu", "Joel and Abijah", "Eleazar and Ithamar"],
       "by": "claude"
      },
      {
       "id": "BT1172",
       "dok": 2,
       "q": "What city was Goliath from?",
       "answer": "Gath",
       "accept": [
        ["gath"]
       ],
       "ref": "1 Samuel 17:4",
       "choices": ["Gaza", "Ashdod", "Ekron"],
       "by": "claude",
       "groups": ["p0389-1172"]
      },
      {
       "id": "BT1173",
       "dok": 2,
       "q": "In what town did Saul visit a medium?",
       "answer": "Endor",
       "accept": [
        ["endor"],
        ["en", "dor"]
       ],
       "ref": "1 Samuel 28:7",
       "choices": ["Gilgal", "Nob", "Ramah"],
       "by": "claude"
      },
      {
       "id": "BT1174",
       "dok": 3,
       "q": "Who was Samuel's father?",
       "answer": "Elkanah",
       "accept": [
        ["elkanah"]
       ],
       "ref": "1 Samuel 1:1,19-20",
       "choices": ["Eli", "Kish", "Manoah"],
       "by": "claude"
      },
      {
       "id": "BT1175",
       "dok": 3,
       "q": "Who was Elkanah's other wife, who provoked Hannah?",
       "answer": "Peninnah",
       "accept": [
        ["peninnah"]
       ],
       "ref": "1 Samuel 1:2-6",
       "choices": ["Orpah", "Michal", "Rizpah"],
       "by": "claude"
      },
      {
       "id": "BT1176",
       "dok": 3,
       "q": "Which idol fell on its face in front of the ark?",
       "answer": "Dagon",
       "accept": [
        ["dagon"]
       ],
       "ref": "1 Samuel 5:2-4",
       "choices": ["Baal", "Chemosh", "Molech"],
       "by": "claude"
      },
      {
       "id": "BT1177",
       "dok": 3,
       "q": "What baby's name meant that the glory had departed from Israel?",
       "answer": "Ichabod",
       "accept": [
        ["ichabod"]
       ],
       "ref": "1 Samuel 4:21",
       "choices": ["Ebenezer", "Jabez", "Ahitub"],
       "by": "claude"
      },
      {
       "id": "BT1178",
       "dok": 3,
       "q": "Who commanded Saul's army?",
       "answer": "Abner",
       "accept": [
        ["abner"]
       ],
       "ref": "1 Samuel 14:50",
       "choices": ["Joab", "Amasa", "Benaiah"],
       "by": "claude"
      },
      {
       "id": "BT1179",
       "dok": 3,
       "q": "Which Edomite killed the priests at Nob?",
       "answer": "Doeg",
       "accept": [
        ["doeg"]
       ],
       "ref": "1 Samuel 22:18",
       "choices": ["Hadad", "Agag", "Ittai"],
       "by": "claude"
      },
      {
       "id": "BT1180",
       "dok": 3,
       "q": "Which king of Gath gave David a place to live?",
       "answer": "Achish",
       "accept": [
        ["achish"]
       ],
       "ref": "1 Samuel 27:2-6",
       "choices": ["Nahash", "Agag", "Hiram"],
       "by": "claude"
      },
      {
       "id": "BT1181",
       "dok": 3,
       "q": "Which Amalekite king did Saul spare against God's command?",
       "answer": "Agag",
       "accept": [
        ["agag"]
       ],
       "ref": "1 Samuel 15:8-9",
       "choices": ["Nahash", "Achish", "Jabin"],
       "by": "claude"
      },
      {
       "id": "BT1182",
       "dok": 3,
       "q": "Which son of Saul was made king of Israel while David ruled Judah?",
       "answer": "Ish-bosheth",
       "accept": [
        ["ishbosheth"],
        ["ish", "bosheth"],
        ["ishbaal"],
        ["eshbaal"]
       ],
       "ref": "2 Samuel 2:8-10",
       "choices": ["Mephibosheth", "Abinadab", "Malchishua"],
       "by": "claude"
      },
      {
       "id": "BT1183",
       "dok": 3,
       "q": "Who died after he reached out to steady the ark?",
       "answer": "Uzzah",
       "accept": [
        ["uzzah"],
        ["uzza"]
       ],
       "ref": "2 Samuel 6:6-7",
       "choices": ["Ahio", "Obed-edom", "Abinadab"],
       "by": "claude"
      },
      {
       "id": "BT1184",
       "dok": 3,
       "q": "In whose house did the ark stay for three months before it came to Jerusalem?",
       "answer": "Obed-edom",
       "accept": [
        ["obededom"],
        ["obed", "edom"]
       ],
       "ref": "2 Samuel 6:11",
       "choices": ["Abinadab", "Uzzah", "Ahio"],
       "by": "claude"
      },
      {
       "id": "BT1185",
       "dok": 3,
       "q": "Which adviser hanged himself after Absalom ignored his advice?",
       "answer": "Ahithophel",
       "accept": [
        ["ahithophel"]
       ],
       "ref": "2 Samuel 17:23",
       "choices": ["Hushai", "Nathan", "Amasa"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-kings",
     "title": "Solomon and the kings",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0137",
       "dok": 1,
       "q": "Who succeeded David as king?",
       "answer": "Solomon",
       "accept": [
        ["solomon"]
       ],
       "ref": "1 Kings 1:39",
       "choices": ["Absalom", "Rehoboam", "Adonijah"],
       "groups": ["solomon-david"]
      },
      {
       "id": "BT0141",
       "dok": 1,
       "q": "Who asked God for wisdom to govern?",
       "answer": "Solomon",
       "accept": [
        ["solomon"]
       ],
       "ref": "1 Kings 3:9-12",
       "choices": ["David", "Saul", "Hezekiah"]
      },
      {
       "id": "BT0145",
       "dok": 1,
       "q": "Who built the first temple in Jerusalem?",
       "answer": "Solomon",
       "accept": [
        ["solomon"]
       ],
       "ref": "1 Kings 6:1",
       "choices": ["David", "Hezekiah", "Zerubbabel"]
      },
      {
       "id": "BT0149",
       "dok": 1,
       "q": "Which prophet confronted the prophets of Baal on Mount Carmel?",
       "answer": "Elijah",
       "accept": [
        ["elijah"]
       ],
       "ref": "1 Kings 18:20-39",
       "choices": ["Elisha", "Isaiah", "Jeremiah"],
       "groups": ["p0149-1188"]
      },
      {
       "id": "BT0153",
       "dok": 1,
       "q": "Who succeeded Elijah as prophet?",
       "answer": "Elisha",
       "accept": [
        ["elisha"]
       ],
       "ref": "2 Kings 2:9-15",
       "choices": ["Isaiah", "Samuel", "Nathan"],
       "groups": ["p0153-1190", "p0153-1204"]
      },
      {
       "id": "BT0489",
       "dok": 2,
       "q": "Which queen visited Solomon to test his wisdom?",
       "answer": "Queen of Sheba",
       "accept": [
        ["sheba"]
       ],
       "ref": "1 Kings 10:1",
       "choices": ["Esther", "Vashti", "Jezebel"]
      },
      {
       "id": "BT0493",
       "dok": 2,
       "q": "Who became king of the northern tribes after Solomon's reign?",
       "answer": "Jeroboam",
       "accept": [
        ["jeroboam"]
       ],
       "ref": "1 Kings 12:20",
       "choices": ["Rehoboam", "Ahab", "Omri"]
      },
      {
       "id": "BT0497",
       "dok": 2,
       "q": "Who became king of Judah after Solomon?",
       "answer": "Rehoboam",
       "accept": [
        ["rehoboam"]
       ],
       "ref": "1 Kings 12:17",
       "choices": ["Jeroboam", "Asa", "Hezekiah"]
      },
      {
       "id": "BT0501",
       "dok": 2,
       "q": "Which king married Jezebel?",
       "answer": "Ahab",
       "accept": [
        ["ahab"]
       ],
       "ref": "1 Kings 16:30-31",
       "choices": ["Omri", "Jehu", "Ahaz"]
      },
      {
       "id": "BT0505",
       "dok": 2,
       "q": "Which prophet was fed by ravens?",
       "answer": "Elijah",
       "accept": [
        ["elijah"]
       ],
       "ref": "1 Kings 17:4-6",
       "choices": ["Elisha", "Amos", "Jonah"]
      },
      {
       "id": "BT0509",
       "dok": 2,
       "q": "Which prophet healed Naaman of leprosy?",
       "answer": "Elisha",
       "accept": [
        ["elisha"]
       ],
       "ref": "2 Kings 5:9-14",
       "choices": ["Elijah", "Isaiah", "Samuel"]
      },
      {
       "id": "BT0513",
       "dok": 2,
       "q": "What river did Naaman wash in?",
       "answer": "Jordan",
       "accept": [
        ["jordan"]
       ],
       "ref": "2 Kings 5:10-14",
       "choices": ["Nile", "Euphrates", "Abana"]
      },
      {
       "id": "BT0517",
       "dok": 2,
       "q": "Which king found the book of the law during temple repairs?",
       "answer": "Josiah",
       "accept": [
        ["josiah"]
       ],
       "ref": "2 Kings 22:8-11",
       "choices": ["Hezekiah", "Manasseh", "Joash"],
       "groups": ["josiah"]
      },
      {
       "id": "BT0521",
       "dok": 2,
       "q": "Which priest found the book of the law in Josiah's reign?",
       "answer": "Hilkiah",
       "accept": [
        ["hilkiah"]
       ],
       "ref": "2 Kings 22:8",
       "choices": ["Zadok", "Eli", "Ezra"],
       "groups": ["josiah"]
      },
      {
       "id": "BT0525",
       "dok": 2,
       "q": "Which empire conquered Samaria in 722/721 BCE?",
       "answer": "Assyria",
       "accept": [
        ["assyria"],
        ["assyrians"],
        ["assyrian"]
       ],
       "ref": "2 Kings 17:5-6",
       "choices": ["Babylon", "Persia", "Egypt"],
       "note": "The Bible does not give the year. The date comes from historians."
      },
      {
       "id": "BT0529",
       "dok": 2,
       "q": "Which empire destroyed Jerusalem's first temple?",
       "answer": "Babylon",
       "accept": [
        ["babylon"],
        ["babylonians"],
        ["babylonian"],
        ["babylonia"],
        ["chaldeans"],
        ["neo", "babylonian"]
       ],
       "ref": "2 Kings 25:8-10",
       "choices": ["Assyria", "Persia", "Rome"],
       "groups": ["bab-a", "bab-b"]
      },
      {
       "id": "BT0877",
       "dok": 3,
       "q": "Who was the craftsman from Tyre who worked bronze for Solomon's temple?",
       "answer": "Hiram",
       "accept": [
        ["hiram"],
        ["huram"],
        ["huram", "abi"],
        ["huramabi"]
       ],
       "ref": "1 Kings 7:13-14",
       "choices": ["Bezalel", "Oholiab", "Adoniram"],
       "note": "Chronicles spells the name Huram."
      },
      {
       "id": "BT0881",
       "dok": 3,
       "q": "Who was Jeroboam's mother?",
       "answer": "Zeruah",
       "accept": [
        ["zeruah"]
       ],
       "ref": "1 Kings 11:26",
       "choices": ["Naamah", "Maacah", "Haggith"]
      },
      {
       "id": "BT0885",
       "dok": 3,
       "q": "Which prophet tore a cloak into twelve pieces before Jeroboam?",
       "answer": "Ahijah the Shilonite",
       "accept": [
        ["ahijah"]
       ],
       "ref": "1 Kings 11:29-31",
       "choices": ["Shemaiah", "Elijah", "Nathan"]
      },
      {
       "id": "BT0889",
       "dok": 3,
       "q": "Who was the widow in Zarephath visited by Elijah?",
       "answer": "She is not named",
       "accept": [
        ["unnamed"],
        ["not", "named"],
        ["no", "name"],
        ["nameless"],
        ["unknown"],
        ["anonymous"],
        ["never", "named"],
        ["isnt", "named"],
        ["none"]
       ],
       "ref": "1 Kings 17:8-16",
       "choices": ["Hannah", "Huldah", "Abigail"],
       "note": "The Bible does not give her name."
      },
      {
       "id": "BT0893",
       "dok": 3,
       "q": "Which king was healed after a shadow moved backward as a sign?",
       "answer": "Hezekiah",
       "accept": [
        ["hezekiah"]
       ],
       "ref": "2 Kings 20:8-11",
       "choices": ["Josiah", "Uzziah", "Asa"]
      },
      {
       "id": "BT0897",
       "dok": 3,
       "q": "Who was the Assyrian commander who threatened Jerusalem under Hezekiah?",
       "answer": "The Rabshakeh (a title)",
       "accept": [
        ["rabshakeh"],
        ["rab", "shakeh"],
        ["field", "commander"],
        ["chief", "cupbearer"]
       ],
       "ref": "2 Kings 18:17-19",
       "choices": ["Nebuzaradan", "Naaman", "Sisera"],
       "note": "Rabshakeh is a title. Some translations say \"field commander.\""
      },
      {
       "id": "BT0901",
       "dok": 3,
       "q": "Which king of Judah was struck with leprosy after entering the temple to burn incense?",
       "answer": "Uzziah",
       "accept": [
        ["uzziah"],
        ["azariah"]
       ],
       "ref": "2 Chronicles 26:16-21",
       "choices": ["Hezekiah", "Ahaz", "Manasseh"],
       "note": "2 Kings 15 calls this king Azariah."
      },
      {
       "id": "BT0905",
       "dok": 3,
       "q": "Who was the father of Josiah?",
       "answer": "Amon",
       "accept": [
        ["amon"]
       ],
       "ref": "2 Kings 21:19-26",
       "choices": ["Manasseh", "Hezekiah", "Jehoiakim"]
      },
      {
       "id": "BT0909",
       "dok": 3,
       "q": "Who was the last king of Judah before Jerusalem fell to Babylon?",
       "answer": "Zedekiah",
       "accept": [
        ["zedekiah"]
       ],
       "ref": "2 Kings 25:1-7",
       "choices": ["Jehoiachin", "Jehoiakim", "Josiah"],
       "groups": ["bab-a"]
      },
      {
       "id": "BT1186",
       "dok": 1,
       "q": "How was Elijah taken up to heaven?",
       "answer": "In a whirlwind",
       "accept": [
        ["in", "whirlwind"],
        ["whirlwind"],
        ["chariot", "fire"],
        ["fiery", "chariot"],
        ["chariot"],
        ["wind"],
        ["tornado"]
       ],
       "ref": "2 Kings 2:11",
       "choices": ["In a pillar of cloud", "Up a ladder from heaven", "On the wings of an eagle"],
       "by": "claude"
      },
      {
       "id": "BT1187",
       "dok": 1,
       "q": "What did Solomon order done with the baby two women fought over?",
       "answer": "Cut him in half",
       "accept": [
        ["cut", "him", "in", "half"],
        ["cut", "half"],
        ["divide", "child"],
        ["divide", "baby"],
        ["cut", "baby"],
        ["cut", "child"],
        ["cut", "two"],
        ["split", "baby"],
        ["split", "half"],
        ["divide", "two"]
       ],
       "ref": "1 Kings 3:24-25",
       "choices": ["Raise him in the palace", "Send him to the priests", "Give him to the older woman"],
       "by": "claude"
      },
      {
       "id": "BT1188",
       "dok": 1,
       "q": "What did God send down on Elijah's altar at Mount Carmel?",
       "answer": "Fire",
       "accept": [
        ["fire"]
       ],
       "ref": "1 Kings 18:38",
       "choices": ["Rain", "Hail", "Manna"],
       "by": "claude",
       "groups": ["p0149-1188"]
      },
      {
       "id": "BT1189",
       "dok": 1,
       "q": "Which queen threatened to kill Elijah?",
       "answer": "Jezebel",
       "accept": [
        ["jezebel"]
       ],
       "ref": "1 Kings 19:1-2",
       "choices": ["Athaliah", "Vashti", "Bathsheba"],
       "by": "claude"
      },
      {
       "id": "BT1190",
       "dok": 1,
       "q": "What did Elisha pick up after Elijah was taken away?",
       "answer": "Elijah's cloak",
       "accept": [
        ["elijah", "cloak"],
        ["cloak"],
        ["mantle"],
        ["robe"],
        ["coat"]
       ],
       "ref": "2 Kings 2:13",
       "choices": ["Elijah's staff", "Elijah's sandals", "Elijah's scroll"],
       "by": "claude",
       "groups": ["p0153-1190"]
      },
      {
       "id": "BT1191",
       "dok": 1,
       "q": "What disease did Naaman have?",
       "answer": "Leprosy",
       "accept": [
        ["leprosy"],
        ["leper"],
        ["skin", "disease"]
       ],
       "ref": "2 Kings 5:1",
       "choices": ["Blindness", "Paralysis", "A withered hand"],
       "by": "claude"
      },
      {
       "id": "BT1192",
       "dok": 1,
       "q": "How many times did Naaman wash in the river?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"],
        ["seven", "times"]
       ],
       "ref": "2 Kings 5:14",
       "choices": ["Three", "Ten", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1193",
       "dok": 1,
       "q": "What happened to Israel's kingdom after Solomon died?",
       "answer": "It split in two",
       "accept": [
        ["split", "in", "two"],
        ["split"],
        ["divided"],
        ["divided", "two"],
        ["separated"],
        ["split", "up"]
       ],
       "ref": "1 Kings 12:16-20",
       "choices": ["It was conquered by Egypt", "It was ruled by priests", "It moved to Hebron"],
       "by": "claude"
      },
      {
       "id": "BT1194",
       "dok": 1,
       "q": "What did Elisha make float on the water?",
       "answer": "An axe head",
       "accept": [
        ["axe", "head"],
        ["axe"],
        ["ax"],
        ["ax", "head"],
        ["axhead"],
        ["iron"],
        ["iron", "axe", "head"]
       ],
       "ref": "2 Kings 6:5-7",
       "choices": ["A sword", "A plow", "A millstone"],
       "by": "claude"
      },
      {
       "id": "BT1195",
       "dok": 1,
       "q": "What was King Solomon famous for?",
       "answer": "His wisdom",
       "accept": [
        ["his", "wisdom"],
        ["wisdom"],
        ["wise"],
        ["being", "wise"]
       ],
       "ref": "1 Kings 4:29-34",
       "choices": ["His strength", "His height", "His skill in battle"],
       "by": "claude"
      },
      {
       "id": "BT1196",
       "dok": 1,
       "q": "What did Elijah say would not fall in Israel for years?",
       "answer": "Rain",
       "accept": [
        ["rain"],
        ["rain", "dew"],
        ["dew"],
        ["dew", "rain"]
       ],
       "ref": "1 Kings 17:1",
       "choices": ["Snow", "Manna", "Hail"],
       "by": "claude"
      },
      {
       "id": "BT1197",
       "dok": 1,
       "q": "What two foods never ran out for the widow who fed Elijah?",
       "answer": "Flour and oil",
       "accept": [
        ["flour", "oil"],
        ["meal", "oil"],
        ["oil"],
        ["flour"]
       ],
       "ref": "1 Kings 17:14-16",
       "choices": ["Bread and fish", "Milk and honey", "Figs and wine"],
       "by": "claude"
      },
      {
       "id": "BT1198",
       "dok": 2,
       "q": "How old was Josiah when he became king?",
       "answer": "Eight",
       "accept": [
        ["eight"],
        ["8"]
       ],
       "ref": "2 Kings 22:1",
       "choices": ["Five", "Twelve", "Twenty"],
       "by": "claude"
      },
      {
       "id": "BT1199",
       "dok": 2,
       "q": "Which king of Judah was given fifteen more years to live?",
       "answer": "Hezekiah",
       "accept": [
        ["hezekiah"]
       ],
       "ref": "2 Kings 20:5-6",
       "choices": ["Josiah", "Asa", "Manasseh"],
       "by": "claude"
      },
      {
       "id": "BT1200",
       "dok": 2,
       "q": "Whose vineyard did King Ahab want?",
       "answer": "Naboth's",
       "accept": [
        ["naboth"]
       ],
       "ref": "1 Kings 21:1-2",
       "choices": ["Naaman's", "Nabal's", "Obadiah's"],
       "by": "claude"
      },
      {
       "id": "BT1201",
       "dok": 2,
       "q": "What animals ate Jezebel's body?",
       "answer": "Dogs",
       "accept": [
        ["dogs"],
        ["dog"]
       ],
       "ref": "2 Kings 9:35-36",
       "choices": ["Lions", "Bears", "Wolves"],
       "by": "claude"
      },
      {
       "id": "BT1202",
       "dok": 2,
       "q": "What did Elijah hear after the wind, the earthquake and the fire?",
       "answer": "A still small voice",
       "accept": [
        ["still", "small", "voice"],
        ["whisper"],
        ["gentle", "whisper"],
        ["low", "whisper"],
        ["small", "voice"],
        ["voice"],
        ["quiet", "voice"]
       ],
       "ref": "1 Kings 19:11-12",
       "choices": ["A loud trumpet", "A choir of angels", "A lion's roar"],
       "by": "claude",
       "note": "Some translations say a gentle whisper."
      },
      {
       "id": "BT1203",
       "dok": 2,
       "q": "In which two towns did Jeroboam set up golden calves?",
       "answer": "Bethel and Dan",
       "accept": [
        ["bethel", "dan"]
       ],
       "ref": "1 Kings 12:28-29",
       "choices": ["Shiloh and Gilgal", "Hebron and Gath", "Samaria and Jericho"],
       "by": "claude"
      },
      {
       "id": "BT1204",
       "dok": 2,
       "q": "What did Elisha ask Elijah to leave him?",
       "answer": "A double portion of his spirit",
       "accept": [
        ["double", "portion", "his", "spirit"],
        ["double", "portion"],
        ["double"],
        ["double", "spirit"],
        ["double", "share"]
       ],
       "ref": "2 Kings 2:9",
       "choices": ["His cloak and staff", "A long and peaceful life", "His place as king"],
       "by": "claude",
       "groups": ["p0153-1204"]
      },
      {
       "id": "BT1205",
       "dok": 2,
       "q": "What wood from Lebanon did Solomon ask King Hiram to cut for the temple?",
       "answer": "Cedar",
       "accept": [
        ["cedar"],
        ["cedars"],
        ["cypress"],
        ["fir"],
        ["juniper"]
       ],
       "ref": "1 Kings 5:6",
       "choices": ["Acacia", "Oak", "Palm"],
       "by": "claude"
      },
      {
       "id": "BT1206",
       "dok": 3,
       "q": "Who killed King Joram, had Jezebel thrown down, and became king of Israel?",
       "answer": "Jehu",
       "accept": [
        ["jehu"]
       ],
       "ref": "2 Kings 9:24-33",
       "choices": ["Hazael", "Omri", "Zimri"],
       "by": "claude"
      },
      {
       "id": "BT1207",
       "dok": 3,
       "q": "Which queen took over Judah and tried to destroy the royal family?",
       "answer": "Athaliah",
       "accept": [
        ["athaliah"]
       ],
       "ref": "2 Kings 11:1",
       "choices": ["Jezebel", "Maacah", "Jehosheba"],
       "by": "claude",
       "groups": ["joash-hidden"]
      },
      {
       "id": "BT1208",
       "dok": 3,
       "q": "Which young prince was hidden in the temple for six years?",
       "answer": "Joash",
       "accept": [
        ["joash"],
        ["jehoash"]
       ],
       "ref": "2 Kings 11:2-3",
       "choices": ["Josiah", "Amon", "Manasseh"],
       "by": "claude",
       "groups": ["joash-hidden"]
      },
      {
       "id": "BT1209",
       "dok": 3,
       "q": "How many years did Manasseh reign in Jerusalem?",
       "answer": "55 years",
       "accept": [
        ["55"],
        ["fifty", "five"]
       ],
       "ref": "2 Kings 21:1",
       "choices": ["29 years", "40 years", "52 years"],
       "by": "claude"
      },
      {
       "id": "BT1210",
       "dok": 3,
       "q": "Which king of Assyria invaded Judah while Hezekiah was king?",
       "answer": "Sennacherib",
       "accept": [
        ["sennacherib"]
       ],
       "ref": "2 Kings 18:13",
       "choices": ["Shalmaneser", "Tiglath-pileser", "Esarhaddon"],
       "by": "claude"
      },
      {
       "id": "BT1211",
       "dok": 3,
       "q": "Which king bought a hill and built the city of Samaria on it?",
       "answer": "Omri",
       "accept": [
        ["omri"]
       ],
       "ref": "1 Kings 16:23-24",
       "choices": ["Ahab", "Baasha", "Jehu"],
       "by": "claude"
      },
      {
       "id": "BT1212",
       "dok": 3,
       "q": "What were the names of the two bronze pillars at Solomon's temple?",
       "answer": "Jachin and Boaz",
       "accept": [
        ["jachin", "boaz"],
        ["jakin", "boaz"]
       ],
       "ref": "1 Kings 7:21",
       "choices": ["Gog and Magog", "Urim and Thummim", "Ebal and Gerizim"],
       "by": "claude"
      },
      {
       "id": "BT1213",
       "dok": 3,
       "q": "Which servant of Elisha was struck with Naaman's leprosy?",
       "answer": "Gehazi",
       "accept": [
        ["gehazi"]
       ],
       "ref": "2 Kings 5:25-27",
       "choices": ["Obadiah", "Baruch", "Ziba"],
       "by": "claude"
      },
      {
       "id": "BT1214",
       "dok": 3,
       "q": "Which prophetess spoke to Josiah's men about the book of the law?",
       "answer": "Huldah",
       "accept": [
        ["huldah"]
       ],
       "ref": "2 Kings 22:14",
       "choices": ["Deborah", "Noadiah", "Miriam"],
       "by": "claude"
      },
      {
       "id": "BT1215",
       "dok": 3,
       "q": "Which prophet warned Ahab he would not return from Ramoth-gilead?",
       "answer": "Micaiah",
       "accept": [
        ["micaiah"]
       ],
       "ref": "1 Kings 22:14-28",
       "choices": ["Micah", "Zedekiah", "Obadiah"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-return",
     "title": "Exile, return and Esther",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0177",
       "dok": 1,
       "q": "Who became queen and helped save her people?",
       "answer": "Esther",
       "accept": [
        ["esther"]
       ],
       "ref": "Esther 4:14-16; 7:3-6",
       "choices": ["Ruth", "Vashti", "Deborah"],
       "groups": ["p0177-1224"]
      },
      {
       "id": "BT0181",
       "dok": 1,
       "q": "Who was Esther's cousin and guardian?",
       "answer": "Mordecai",
       "accept": [
        ["mordecai"]
       ],
       "ref": "Esther 2:7",
       "choices": ["Haman", "Boaz", "Nehemiah"]
      },
      {
       "id": "BT0533",
       "dok": 2,
       "q": "Who led the first group of exiles back to rebuild the temple?",
       "answer": "Zerubbabel",
       "accept": [
        ["zerubbabel"],
        ["sheshbazzar"]
       ],
       "ref": "Ezra 2:1-2; 3:8",
       "choices": ["Nehemiah", "Ezra", "Daniel"],
       "note": "Ezra 1 names Sheshbazzar as the leader who brought the temple vessels back, so Sheshbazzar is accepted too."
      },
      {
       "id": "BT0537",
       "dok": 2,
       "q": "Who led a later return and taught the law?",
       "answer": "Ezra",
       "accept": [
        ["ezra"]
       ],
       "ref": "Ezra 7:6-10",
       "choices": ["Zerubbabel", "Daniel", "Haggai"],
       "groups": ["p0537-1237"]
      },
      {
       "id": "BT0541",
       "dok": 2,
       "q": "Who oversaw rebuilding Jerusalem's walls?",
       "answer": "Nehemiah",
       "accept": [
        ["nehemiah"]
       ],
       "ref": "Nehemiah 2:17-18; 6:15",
       "choices": ["Ezra", "Zerubbabel", "Solomon"],
       "groups": ["neh-a", "p0541-1216"]
      },
      {
       "id": "BT0545",
       "dok": 2,
       "q": "Who opposed Nehemiah's rebuilding alongside Tobiah?",
       "answer": "Sanballat",
       "accept": [
        ["sanballat"]
       ],
       "ref": "Nehemiah 4:1-3",
       "choices": ["Haman", "Balak", "Rehum"],
       "groups": ["neh-a", "neh-b"]
      },
      {
       "id": "BT0549",
       "dok": 2,
       "q": "Who plotted against the Jews in Esther?",
       "answer": "Haman",
       "accept": [
        ["haman"]
       ],
       "ref": "Esther 3:5-6",
       "choices": ["Mordecai", "Sanballat", "Tobiah"],
       "groups": ["p0549-1220"]
      },
      {
       "id": "BT0553",
       "dok": 2,
       "q": "Which Jewish festival commemorates deliverance in Esther?",
       "answer": "Purim",
       "accept": [
        ["purim"]
       ],
       "ref": "Esther 9:26-28",
       "choices": ["Passover", "Tabernacles", "Pentecost"]
      },
      {
       "id": "BT0953",
       "dok": 3,
       "q": "Who was the Persian king who authorized the first return of exiles?",
       "answer": "Cyrus",
       "accept": [
        ["cyrus"]
       ],
       "ref": "Ezra 1:1-4",
       "choices": ["Darius", "Artaxerxes", "Nebuchadnezzar"]
      },
      {
       "id": "BT0957",
       "dok": 3,
       "q": "Which Persian king was ruling when Ezra arrived in Jerusalem?",
       "answer": "Artaxerxes",
       "accept": [
        ["artaxerxes"]
       ],
       "ref": "Ezra 7:1-8",
       "choices": ["Cyrus", "Darius", "Ahasuerus"],
       "note": "Most scholars date this to Artaxerxes I. Some argue for Artaxerxes II."
      },
      {
       "id": "BT0961",
       "dok": 3,
       "q": "Who was Nehemiah's opponent described as an Ammonite official?",
       "answer": "Tobiah",
       "accept": [
        ["tobiah"]
       ],
       "ref": "Nehemiah 2:10",
       "choices": ["Sanballat", "Geshem", "Haman"],
       "groups": ["neh-b"]
      },
      {
       "id": "BT0965",
       "dok": 3,
       "q": "What was Esther's Hebrew name?",
       "answer": "Hadassah",
       "accept": [
        ["hadassah"]
       ],
       "ref": "Esther 2:7",
       "choices": ["Deborah", "Naomi", "Hannah"]
      },
      {
       "id": "BT0969",
       "dok": 3,
       "q": "Who was Esther's father?",
       "answer": "Abihail",
       "accept": [
        ["abihail"]
       ],
       "ref": "Esther 2:15",
       "choices": ["Mordecai", "Jair", "Kish"]
      },
      {
       "id": "BT0973",
       "dok": 3,
       "q": "Who was the Persian king in Esther?",
       "answer": "Ahasuerus (Xerxes)",
       "accept": [
        ["ahasuerus"],
        ["xerxes"],
        ["assuerus"]
       ],
       "ref": "Esther 1:1",
       "choices": ["Cyrus", "Darius", "Nebuchadnezzar"],
       "note": "Many translations and historians identify Ahasuerus as Xerxes I."
      },
      {
       "id": "BT1216",
       "dok": 1,
       "q": "What did Nehemiah go to Jerusalem to rebuild?",
       "answer": "The walls",
       "accept": [
        ["walls"],
        ["wall"],
        ["city", "walls"],
        ["city", "wall"]
       ],
       "ref": "Nehemiah 2:17",
       "choices": ["The temple", "The royal palace", "The pool of Siloam"],
       "by": "claude",
       "groups": ["p0541-1216"]
      },
      {
       "id": "BT1217",
       "dok": 1,
       "q": "To what city did the exiles return so they could rebuild the temple?",
       "answer": "Jerusalem",
       "accept": [
        ["jerusalem"]
       ],
       "ref": "Ezra 1:2-3",
       "choices": ["Jericho", "Samaria", "Nineveh"],
       "by": "claude"
      },
      {
       "id": "BT1218",
       "dok": 1,
       "q": "Who was queen of Persia before Esther?",
       "answer": "Vashti",
       "accept": [
        ["vashti"]
       ],
       "ref": "Esther 1:9-19",
       "choices": ["Jezebel", "Zeresh", "Athaliah"],
       "by": "claude",
       "groups": ["p1218-1252"]
      },
      {
       "id": "BT1219",
       "dok": 1,
       "q": "How did Haman die?",
       "answer": "He was hanged on his own gallows",
       "accept": [
        ["he", "hanged", "on", "his", "own", "gallows"],
        ["hanged"],
        ["hung"],
        ["gallows"],
        ["hanging"],
        ["impaled"],
        ["hanged", "gallows"]
       ],
       "ref": "Esther 7:9-10",
       "choices": ["He was thrown to the lions", "He was beheaded", "He took his own life"],
       "by": "claude",
       "note": "Some translations say he was impaled on a pole."
      },
      {
       "id": "BT1220",
       "dok": 1,
       "q": "Why was Haman angry with Mordecai?",
       "answer": "Mordecai would not bow to him",
       "accept": [
        ["mordecai", "would", "not", "bow", "him"],
        ["not", "bow"],
        ["refused", "bow"],
        ["didnt", "bow"],
        ["wouldnt", "bow"],
        ["wouldnt", "bow", "down"],
        ["bow"],
        ["didnt", "bow", "down"]
       ],
       "ref": "Esther 3:2-5",
       "choices": ["Mordecai refused to pay a tax", "Mordecai insulted his wife", "Mordecai took his land"],
       "by": "claude",
       "groups": ["mordecai-bow", "p0549-1220"]
      },
      {
       "id": "BT1221",
       "dok": 1,
       "q": "Which people did Esther belong to?",
       "answer": "The Jews",
       "accept": [
        ["jews"],
        ["jewish"],
        ["jew"],
        ["israelites"],
        ["israel"],
        ["hebrews"],
        ["hebrew"]
       ],
       "ref": "Esther 2:5-10",
       "choices": ["The Egyptians", "The Philistines", "The Greeks"],
       "by": "claude"
      },
      {
       "id": "BT1222",
       "dok": 1,
       "q": "What did the king hold out to show that Esther was welcome?",
       "answer": "His golden scepter",
       "accept": [
        ["his", "golden", "scepter"],
        ["scepter"],
        ["sceptre"],
        ["gold", "scepter"],
        ["golden", "sceptre"]
       ],
       "ref": "Esther 5:2",
       "choices": ["His royal ring", "His golden cup", "His crown"],
       "by": "claude"
      },
      {
       "id": "BT1223",
       "dok": 1,
       "q": "What did the king place on Esther's head when he chose her?",
       "answer": "A crown",
       "accept": [
        ["crown"],
        ["royal", "crown"]
       ],
       "ref": "Esther 2:17",
       "choices": ["A veil", "An olive wreath", "A turban"],
       "by": "claude"
      },
      {
       "id": "BT1224",
       "dok": 1,
       "q": "What did Esther ask the Jews to do for three days?",
       "answer": "Fast",
       "accept": [
        ["fast"],
        ["fasting"],
        ["fast", "pray"],
        ["pray", "fast"],
        ["not", "eat"],
        ["not", "eat", "drink"]
       ],
       "ref": "Esther 4:16",
       "choices": ["Leave the city", "Gather weapons", "Stay inside their homes"],
       "by": "claude",
       "groups": ["p0177-1224"]
      },
      {
       "id": "BT1225",
       "dok": 1,
       "q": "What did Esther invite the king and Haman to?",
       "answer": "A banquet",
       "accept": [
        ["banquet"],
        ["feast"],
        ["dinner"],
        ["meal"],
        ["party"]
       ],
       "ref": "Esther 5:4",
       "choices": ["A wedding", "A sacrifice", "A hunt"],
       "by": "claude"
      },
      {
       "id": "BT1226",
       "dok": 1,
       "q": "To what land had Nebuchadnezzar taken the people of Judah?",
       "answer": "Babylon",
       "accept": [
        ["babylon"],
        ["babylonia"]
       ],
       "ref": "Ezra 2:1",
       "choices": ["Egypt", "Greece", "Rome"],
       "by": "claude"
      },
      {
       "id": "BT1227",
       "dok": 1,
       "q": "What did Nehemiah's builders hold in one hand while they worked with the other?",
       "answer": "A weapon",
       "accept": [
        ["weapon"],
        ["weapons"],
        ["sword"],
        ["spear"],
        ["swords"]
       ],
       "ref": "Nehemiah 4:17",
       "choices": ["A torch", "A scroll", "A trumpet"],
       "by": "claude"
      },
      {
       "id": "BT1228",
       "dok": 1,
       "q": "Who read the Law aloud to the people after the walls were rebuilt?",
       "answer": "Ezra",
       "accept": [
        ["ezra"]
       ],
       "ref": "Nehemiah 8:1-3",
       "choices": ["Zerubbabel", "Mordecai", "Haggai"],
       "by": "claude"
      },
      {
       "id": "BT1229",
       "dok": 1,
       "q": "What had happened to the gates of Jerusalem when Nehemiah heard the news?",
       "answer": "They had been burned",
       "accept": [
        ["they", "had", "been", "burned"],
        ["burned"],
        ["burnt"],
        ["fire"],
        ["burned", "fire"],
        ["burned", "down"]
       ],
       "ref": "Nehemiah 1:3",
       "choices": ["They had been carried to Babylon", "They had been locked by Sanballat", "They had been sold to the Edomites"],
       "by": "claude"
      },
      {
       "id": "BT1230",
       "dok": 2,
       "q": "What job did Nehemiah have in the Persian court?",
       "answer": "Cupbearer",
       "accept": [
        ["cupbearer"],
        ["cup", "bearer"],
        ["butler"]
       ],
       "ref": "Nehemiah 1:11",
       "choices": ["Scribe", "Gatekeeper", "Treasurer"],
       "by": "claude"
      },
      {
       "id": "BT1231",
       "dok": 2,
       "q": "In what city was the palace of King Ahasuerus?",
       "answer": "Susa",
       "accept": [
        ["susa"],
        ["shushan"]
       ],
       "ref": "Esther 1:2",
       "choices": ["Babylon", "Nineveh", "Damascus"],
       "by": "claude"
      },
      {
       "id": "BT1232",
       "dok": 2,
       "q": "How many days did it take to finish the wall of Jerusalem?",
       "answer": "52 days",
       "accept": [
        ["52", "days"],
        ["52"],
        ["fifty", "two"]
       ],
       "ref": "Nehemiah 6:15",
       "choices": ["40 days", "70 days", "120 days"],
       "by": "claude"
      },
      {
       "id": "BT1233",
       "dok": 2,
       "q": "What did Haman have cast to choose a day to destroy the Jews?",
       "answer": "Lots",
       "accept": [
        ["lots"],
        ["lot"],
        ["pur"],
        ["casting", "lots"],
        ["cast", "lots"]
       ],
       "ref": "Esther 3:7",
       "choices": ["Votes", "Coins", "Arrows"],
       "by": "claude"
      },
      {
       "id": "BT1234",
       "dok": 2,
       "q": "What did Mordecai ride when the king honored him?",
       "answer": "The king's horse",
       "accept": [
        ["king", "horse"],
        ["horse"],
        ["kings", "horse"],
        ["royal", "horse"]
       ],
       "ref": "Esther 6:8-11",
       "choices": ["A camel", "A chariot", "A white donkey"],
       "by": "claude"
      },
      {
       "id": "BT1235",
       "dok": 2,
       "q": "What did Mordecai learn that two of the king's guards were planning?",
       "answer": "To kill the king",
       "accept": [
        ["kill", "king"],
        ["assassinate", "king"],
        ["murder", "king"],
        ["assassination"],
        ["kill", "ahasuerus"],
        ["kill", "xerxes"],
        ["kill", "him"]
       ],
       "ref": "Esther 2:21-22",
       "choices": ["To rob the treasury", "To free the prisoners", "To burn the palace"],
       "by": "claude",
       "groups": ["p1235-1249"]
      },
      {
       "id": "BT1236",
       "dok": 2,
       "q": "How many provinces did King Ahasuerus rule?",
       "answer": "127",
       "accept": [
        ["127"],
        ["hundred", "twenty", "seven"],
        ["one", "hundred", "twenty", "seven"],
        ["127", "provinces"]
       ],
       "ref": "Esther 1:1",
       "choices": ["70", "100", "150"],
       "by": "claude"
      },
      {
       "id": "BT1237",
       "dok": 2,
       "q": "What work was Ezra trained in?",
       "answer": "He was a scribe",
       "accept": [
        ["he", "scribe"],
        ["scribe"],
        ["priest"],
        ["priest", "scribe"],
        ["teacher", "law"],
        ["teacher"]
       ],
       "ref": "Ezra 7:6",
       "choices": ["He was a cupbearer", "He was a carpenter", "He was a soldier"],
       "by": "claude",
       "groups": ["p0537-1237"]
      },
      {
       "id": "BT1238",
       "dok": 2,
       "q": "What did many of the older people do when they saw the new temple's foundation?",
       "answer": "They wept",
       "accept": [
        ["they", "wept"],
        ["wept"],
        ["cried"],
        ["weeping"],
        ["crying"],
        ["wept", "loud", "voice"],
        ["wept", "aloud"]
       ],
       "ref": "Ezra 3:12",
       "choices": ["They refused to help", "They tore their clothes", "They left the city"],
       "by": "claude"
      },
      {
       "id": "BT1239",
       "dok": 2,
       "q": "What did Nehemiah do secretly at night after he reached Jerusalem?",
       "answer": "He inspected the walls",
       "accept": [
        ["he", "inspected", "walls"],
        ["inspected", "walls"],
        ["inspected", "wall"],
        ["walls"],
        ["wall"],
        ["looked", "walls"],
        ["examined", "walls"],
        ["viewed", "wall"],
        ["surveyed", "walls"]
       ],
       "ref": "Nehemiah 2:12-15",
       "choices": ["He prayed at the temple", "He met with Sanballat", "He closed the city gates"],
       "by": "claude"
      },
      {
       "id": "BT1240",
       "dok": 2,
       "q": "Which Persian king gave Nehemiah leave to go to Jerusalem?",
       "answer": "Artaxerxes",
       "accept": [
        ["artaxerxes"]
       ],
       "ref": "Nehemiah 2:1-6",
       "choices": ["Cyrus", "Darius", "Belshazzar"],
       "by": "claude"
      },
      {
       "id": "BT1241",
       "dok": 2,
       "q": "Which king found the old decree of Cyrus and let the temple work go on?",
       "answer": "Darius",
       "accept": [
        ["darius"]
       ],
       "ref": "Ezra 6:1-12",
       "choices": ["Artaxerxes", "Ahasuerus", "Belshazzar"],
       "by": "claude"
      },
      {
       "id": "BT1242",
       "dok": 2,
       "q": "Who was Haman's wife?",
       "answer": "Zeresh",
       "accept": [
        ["zeresh"]
       ],
       "ref": "Esther 5:10",
       "choices": ["Vashti", "Hadassah", "Orpah"],
       "by": "claude"
      },
      {
       "id": "BT1243",
       "dok": 3,
       "q": "Which two prophets urged the exiles to rebuild the temple?",
       "answer": "Haggai and Zechariah",
       "accept": [
        ["haggai", "zechariah"]
       ],
       "ref": "Ezra 5:1",
       "choices": ["Isaiah and Jeremiah", "Joel and Amos", "Nahum and Habakkuk"],
       "by": "claude"
      },
      {
       "id": "BT1244",
       "dok": 3,
       "q": "Which priest rebuilt the altar alongside Zerubbabel?",
       "answer": "Jeshua",
       "accept": [
        ["jeshua"],
        ["joshua"],
        ["jeshua", "jozadak"]
       ],
       "ref": "Ezra 3:2",
       "choices": ["Eliashib", "Hilkiah", "Seraiah"],
       "by": "claude",
       "groups": ["ezra32"]
      },
      {
       "id": "BT1245",
       "dok": 3,
       "q": "Which high priest helped rebuild the Sheep Gate?",
       "answer": "Eliashib",
       "accept": [
        ["eliashib"]
       ],
       "ref": "Nehemiah 3:1",
       "choices": ["Hilkiah", "Zadok", "Abiathar"],
       "by": "claude"
      },
      {
       "id": "BT1246",
       "dok": 3,
       "q": "Who was the Arab who mocked Nehemiah's plan?",
       "answer": "Geshem",
       "accept": [
        ["geshem"],
        ["gashmu"],
        ["geshem", "arab"]
       ],
       "ref": "Nehemiah 2:19",
       "choices": ["Tobiah", "Sanballat", "Shemaiah"],
       "by": "claude"
      },
      {
       "id": "BT1247",
       "dok": 3,
       "q": "Who brought Nehemiah the sad news from Jerusalem?",
       "answer": "Hanani",
       "accept": [
        ["hanani"]
       ],
       "ref": "Nehemiah 1:2-3",
       "choices": ["Eliashib", "Shallum", "Tobiah"],
       "by": "claude"
      },
      {
       "id": "BT1248",
       "dok": 3,
       "q": "What animal did Tobiah joke could break down Nehemiah's wall?",
       "answer": "A fox",
       "accept": [
        ["fox"],
        ["jackal"]
       ],
       "ref": "Nehemiah 4:3",
       "choices": ["A goat", "A lizard", "A mouse"],
       "by": "claude"
      },
      {
       "id": "BT1249",
       "dok": 3,
       "q": "Which two guards plotted to kill King Ahasuerus?",
       "answer": "Bigthan and Teresh",
       "accept": [
        ["bigthan", "teresh"],
        ["bigthana", "teresh"]
       ],
       "ref": "Esther 2:21-23",
       "choices": ["Hegai and Shaashgaz", "Hathach and Memucan", "Harbona and Carkas"],
       "by": "claude",
       "groups": ["p1235-1249"]
      },
      {
       "id": "BT1250",
       "dok": 3,
       "q": "Which official was in charge of the women when Esther came to the palace?",
       "answer": "Hegai",
       "accept": [
        ["hegai"],
        ["hege"]
       ],
       "ref": "Esther 2:8",
       "choices": ["Hathach", "Harbona", "Memucan"],
       "by": "claude"
      },
      {
       "id": "BT1251",
       "dok": 3,
       "q": "Which official carried messages between Esther and Mordecai?",
       "answer": "Hathach",
       "accept": [
        ["hathach"],
        ["hatach"],
        ["hathak"]
       ],
       "ref": "Esther 4:5-10",
       "choices": ["Hegai", "Teresh", "Harbona"],
       "by": "claude"
      },
      {
       "id": "BT1252",
       "dok": 3,
       "q": "Which adviser told the king to replace Queen Vashti?",
       "answer": "Memucan",
       "accept": [
        ["memucan"]
       ],
       "ref": "Esther 1:16-19",
       "choices": ["Haman", "Carshena", "Harbona"],
       "by": "claude",
       "groups": ["p1218-1252"]
      },
      {
       "id": "BT1253",
       "dok": 3,
       "q": "How many cubits high was the gallows Haman built?",
       "answer": "50 cubits",
       "accept": [
        ["50", "cubits"],
        ["50"],
        ["fifty"]
       ],
       "ref": "Esther 5:14",
       "choices": ["20 cubits", "30 cubits", "100 cubits"],
       "by": "claude"
      },
      {
       "id": "BT1254",
       "dok": 3,
       "q": "How many sons of Haman were killed?",
       "answer": "Ten",
       "accept": [
        ["ten"],
        ["10"]
       ],
       "ref": "Esther 9:7-10",
       "choices": ["Three", "Seven", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1255",
       "dok": 3,
       "q": "According to Ezra, who was Zerubbabel's father?",
       "answer": "Shealtiel",
       "accept": [
        ["shealtiel"],
        ["salathiel"]
       ],
       "ref": "Ezra 3:2",
       "choices": ["Jozadak", "Hachaliah", "Hilkiah"],
       "by": "claude",
       "groups": ["ezra32"]
      }
     ]
    },
    {
     "id": "ot-wisdom",
     "title": "Job, Psalms and Proverbs",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0185",
       "dok": 1,
       "q": "Who suffered severe trials yet continued to address God?",
       "answer": "Job",
       "accept": [
        ["job"]
       ],
       "ref": "Job 1-2",
       "choices": ["Jonah", "Noah", "Lot"],
       "groups": ["p0185-1270", "p0185-1271"]
      },
      {
       "id": "BT0189",
       "dok": 1,
       "q": "Which book contains the psalm that begins 'The LORD is my shepherd'?",
       "answer": "Psalms",
       "accept": [
        ["psalms"],
        ["psalm"],
        ["psalter"]
       ],
       "ref": "Psalm 23:1",
       "choices": ["Proverbs", "Isaiah", "Ecclesiastes"],
       "note": "Psalm numbers are one lower in Bibles that follow the Greek and Latin numbering."
      },
      {
       "id": "BT0193",
       "dok": 1,
       "q": "Who is traditionally associated with many psalms?",
       "answer": "David",
       "accept": [
        ["david"]
       ],
       "ref": "Psalm 3 superscription; 2 Samuel 23:1",
       "choices": ["Samuel", "Isaiah", "Elijah"],
       "note": "The psalm headings link David to about half of the psalms. Scholars read those headings in different ways."
      },
      {
       "id": "BT0197",
       "dok": 1,
       "q": "Which book is famous for short sayings about wisdom?",
       "answer": "Proverbs",
       "accept": [
        ["proverbs"]
       ],
       "ref": "Proverbs 1:1-7",
       "choices": ["Psalms", "Job", "Lamentations"],
       "groups": ["p0197-1256", "p0197-1269"]
      },
      {
       "id": "BT0557",
       "dok": 2,
       "q": "Which psalm begins 'The heavens declare the glory of God'?",
       "answer": "Psalm 19",
       "accept": [
        ["19"],
        ["nineteen"]
       ],
       "ref": "Psalm 19:1",
       "choices": ["Psalm 1", "Psalm 23", "Psalm 100"],
       "note": "Psalm numbers are one lower in Bibles that follow the Greek and Latin numbering."
      },
      {
       "id": "BT0561",
       "dok": 2,
       "q": "Which psalm begins 'God is our refuge and strength'?",
       "answer": "Psalm 46",
       "accept": [
        ["46"]
       ],
       "ref": "Psalm 46:1",
       "choices": ["Psalm 23", "Psalm 51", "Psalm 91"],
       "note": "Psalm numbers are one lower in Bibles that follow the Greek and Latin numbering."
      },
      {
       "id": "BT0977",
       "dok": 3,
       "q": "Which of Job's friends was a Temanite?",
       "answer": "Eliphaz",
       "accept": [
        ["eliphaz"]
       ],
       "ref": "Job 2:11",
       "choices": ["Bildad", "Zophar", "Elihu"]
      },
      {
       "id": "BT0981",
       "dok": 3,
       "q": "Which of Job's friends was a Shuhite?",
       "answer": "Bildad",
       "accept": [
        ["bildad"]
       ],
       "ref": "Job 2:11",
       "choices": ["Eliphaz", "Zophar", "Elihu"]
      },
      {
       "id": "BT0985",
       "dok": 3,
       "q": "Which of Job's friends was a Naamathite?",
       "answer": "Zophar",
       "accept": [
        ["zophar"]
       ],
       "ref": "Job 2:11",
       "choices": ["Eliphaz", "Bildad", "Elihu"]
      },
      {
       "id": "BT0989",
       "dok": 3,
       "q": "Who was the younger speaker who addressed Job after his three friends?",
       "answer": "Elihu",
       "accept": [
        ["elihu"]
       ],
       "ref": "Job 32:2-5",
       "choices": ["Eliphaz", "Bildad", "Zophar"]
      },
      {
       "id": "BT0993",
       "dok": 3,
       "q": "Which psalm is attributed to Moses in its superscription?",
       "answer": "Psalm 90",
       "accept": [
        ["90"],
        ["ninety"]
       ],
       "ref": "Psalm 90 superscription",
       "choices": ["Psalm 1", "Psalm 51", "Psalm 72"],
       "note": "Psalm numbers are one lower in Bibles that follow the Greek and Latin numbering."
      },
      {
       "id": "BT0997",
       "dok": 3,
       "q": "Which psalm is the longest chapter in the Bible?",
       "answer": "Psalm 119",
       "accept": [
        ["119"]
       ],
       "ref": "Psalm 119",
       "choices": ["Psalm 117", "Psalm 150", "Psalm 23"],
       "note": "Psalm numbers are one lower in Bibles that follow the Greek and Latin numbering.",
       "groups": ["p0997-1264"]
      },
      {
       "id": "BT1256",
       "dok": 1,
       "q": "What does Proverbs say is the beginning of knowledge?",
       "answer": "The fear of the LORD",
       "accept": [
        ["fear", "lord"],
        ["fear", "god"]
       ],
       "ref": "Proverbs 1:7",
       "choices": ["The love of learning", "Obedience to parents", "The advice of elders"],
       "by": "claude",
       "groups": ["p0197-1256"]
      },
      {
       "id": "BT1257",
       "dok": 1,
       "q": "In Psalm 23, what does the LORD prepare in front of David's enemies?",
       "answer": "A table",
       "accept": [
        ["table"],
        ["feast"],
        ["meal"],
        ["banquet"]
       ],
       "ref": "Psalm 23:5",
       "choices": ["A throne", "A crown", "A fortress"],
       "by": "claude",
       "groups": ["ps23"]
      },
      {
       "id": "BT1258",
       "dok": 1,
       "q": "In Psalm 23, beside what kind of waters does the LORD lead David?",
       "answer": "Still waters",
       "accept": [
        ["still", "waters"],
        ["still"],
        ["quiet"],
        ["quiet", "waters"],
        ["calm"],
        ["calm", "waters"],
        ["peaceful", "waters"]
       ],
       "ref": "Psalm 23:2",
       "choices": ["Deep waters", "Rushing waters", "Bitter waters"],
       "by": "claude",
       "groups": ["ps23"]
      },
      {
       "id": "BT1259",
       "dok": 1,
       "q": "Which book says there is a time for everything?",
       "answer": "Ecclesiastes",
       "accept": [
        ["ecclesiastes"]
       ],
       "ref": "Ecclesiastes 3:1",
       "choices": ["Proverbs", "Job", "Lamentations"],
       "by": "claude"
      },
      {
       "id": "BT1260",
       "dok": 1,
       "q": "How many psalms are in the book of Psalms?",
       "answer": "150",
       "accept": [
        ["150"],
        ["hundred", "fifty"],
        ["one", "hundred", "fifty"]
       ],
       "ref": "Psalm 150",
       "choices": ["100", "119", "200"],
       "by": "claude",
       "note": "Orthodox Bibles include one more, Psalm 151."
      },
      {
       "id": "BT1261",
       "dok": 1,
       "q": "What insect does Proverbs tell a lazy person to watch?",
       "answer": "The ant",
       "accept": [
        ["ant"],
        ["ants"]
       ],
       "ref": "Proverbs 6:6",
       "choices": ["The bee", "The locust", "The spider"],
       "by": "claude"
      },
      {
       "id": "BT1262",
       "dok": 1,
       "q": "What does Proverbs say goes before destruction?",
       "answer": "Pride",
       "accept": [
        ["pride"]
       ],
       "ref": "Proverbs 16:18",
       "choices": ["Anger", "Greed", "Laziness"],
       "by": "claude"
      },
      {
       "id": "BT1263",
       "dok": 1,
       "q": "What kind of answer turns away anger, according to Proverbs?",
       "answer": "A soft answer",
       "accept": [
        ["soft", "answer"],
        ["soft"],
        ["gentle"],
        ["gentle", "answer"],
        ["kind"],
        ["kind", "answer"]
       ],
       "ref": "Proverbs 15:1",
       "choices": ["A quick answer", "A bold answer", "A clever answer"],
       "by": "claude"
      },
      {
       "id": "BT1264",
       "dok": 1,
       "q": "Psalm 119 says God's word is a lamp to what?",
       "answer": "My feet",
       "accept": [
        ["my", "feet"],
        ["feet"]
       ],
       "ref": "Psalm 119:105",
       "choices": ["My heart", "My eyes", "My people"],
       "by": "claude",
       "groups": ["p0997-1264"]
      },
      {
       "id": "BT1265",
       "dok": 1,
       "q": "What covered Job's body from head to foot?",
       "answer": "Painful sores",
       "accept": [
        ["painful", "sores"],
        ["sores"],
        ["boils"]
       ],
       "ref": "Job 2:7",
       "choices": ["Bruises", "Snake bites", "Burns"],
       "by": "claude"
      },
      {
       "id": "BT1266",
       "dok": 1,
       "q": "Who asked God for permission to test Job?",
       "answer": "Satan",
       "accept": [
        ["satan"],
        ["devil"],
        ["adversary"],
        ["accuser"]
       ],
       "ref": "Job 1:6-12",
       "choices": ["Gabriel", "Eliphaz", "Job's wife"],
       "by": "claude"
      },
      {
       "id": "BT1267",
       "dok": 1,
       "q": "How many friends came to comfort Job?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"]
       ],
       "ref": "Job 2:11",
       "choices": ["Two", "Seven", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1268",
       "dok": 1,
       "q": "In Psalm 1, what is the person who loves God's law compared to?",
       "answer": "A tree",
       "accept": [
        ["tree"],
        ["tree", "planted", "water"],
        ["tree", "by", "water"]
       ],
       "ref": "Psalm 1:1-3",
       "choices": ["A strong tower", "A lamp", "A lion"],
       "by": "claude",
       "groups": ["p1268-1276"]
      },
      {
       "id": "BT1269",
       "dok": 1,
       "q": "Which king is named in the first verse of Proverbs?",
       "answer": "Solomon",
       "accept": [
        ["solomon"]
       ],
       "ref": "Proverbs 1:1",
       "choices": ["Hezekiah", "Josiah", "Saul"],
       "by": "claude",
       "groups": ["p0197-1269"]
      },
      {
       "id": "BT1270",
       "dok": 2,
       "q": "In what land did Job live?",
       "answer": "Uz",
       "accept": [
        ["uz"],
        ["land", "uz"]
       ],
       "ref": "Job 1:1",
       "choices": ["Ur", "Moab", "Goshen"],
       "by": "claude",
       "groups": ["p0185-1270"]
      },
      {
       "id": "BT1271",
       "dok": 2,
       "q": "How many sons did Job have before his troubles began?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"]
       ],
       "ref": "Job 1:2",
       "choices": ["Three", "Ten", "Twelve"],
       "by": "claude",
       "groups": ["p0185-1271"]
      },
      {
       "id": "BT1272",
       "dok": 2,
       "q": "What destroyed the house where Job's children were eating?",
       "answer": "A great wind",
       "accept": [
        ["great", "wind"],
        ["wind"],
        ["strong", "wind"],
        ["storm"],
        ["mighty", "wind"],
        ["tornado"]
       ],
       "ref": "Job 1:18-19",
       "choices": ["An earthquake", "A flood", "A fire"],
       "by": "claude"
      },
      {
       "id": "BT1273",
       "dok": 2,
       "q": "Out of what did God answer Job?",
       "answer": "A whirlwind",
       "accept": [
        ["whirlwind"],
        ["storm"],
        ["tempest"],
        ["tornado"]
       ],
       "ref": "Job 38:1",
       "choices": ["A burning bush", "A pillar of fire", "A still small voice"],
       "by": "claude"
      },
      {
       "id": "BT1274",
       "dok": 2,
       "q": "What word does Ecclesiastes repeat to say that life is fleeting?",
       "answer": "Vanity",
       "accept": [
        ["vanity"],
        ["meaningless"],
        ["vanities"],
        ["futility"],
        ["futile"],
        ["hevel"]
       ],
       "ref": "Ecclesiastes 1:2",
       "choices": ["Folly", "Sorrow", "Wisdom"],
       "by": "claude",
       "note": "Some translations say meaningless."
      },
      {
       "id": "BT1275",
       "dok": 2,
       "q": "Iron sharpens iron. What does Proverbs say sharpens a person?",
       "answer": "Another person",
       "accept": [
        ["another", "person"],
        ["friend"],
        ["man"],
        ["another", "man"],
        ["one", "another"],
        ["person"],
        ["friends"],
        ["other", "people"],
        ["each", "other"]
       ],
       "ref": "Proverbs 27:17",
       "choices": ["Hard work", "Suffering", "The fear of the LORD"],
       "by": "claude"
      },
      {
       "id": "BT1276",
       "dok": 2,
       "q": "Which psalm describes the person who does not walk in the counsel of the wicked?",
       "answer": "Psalm 1",
       "accept": [
        ["psalm", "1"],
        ["1"],
        ["first"],
        ["1st"]
       ],
       "ref": "Psalm 1:1",
       "choices": ["Psalm 8", "Psalm 24", "Psalm 100"],
       "by": "claude",
       "groups": ["p1268-1276"]
      },
      {
       "id": "BT1277",
       "dok": 2,
       "q": "Which psalm opens with the words Jesus cried from the cross, 'My God, my God, why have you forsaken me?'",
       "answer": "Psalm 22",
       "accept": [
        ["psalm", "22"],
        ["22"],
        ["twenty", "two"],
        ["22nd"]
       ],
       "ref": "Psalm 22:1; Matthew 27:46",
       "choices": ["Psalm 2", "Psalm 16", "Psalm 69"],
       "by": "claude",
       "groups": ["p1277-1406"]
      },
      {
       "id": "BT1278",
       "dok": 2,
       "q": "Which psalm is linked to David's repentance after Nathan confronted him?",
       "answer": "Psalm 51",
       "accept": [
        ["psalm", "51"],
        ["51"],
        ["fifty", "one"],
        ["51st"]
       ],
       "ref": "Psalm 51 superscription",
       "choices": ["Psalm 8", "Psalm 90", "Psalm 121"],
       "by": "claude"
      },
      {
       "id": "BT1279",
       "dok": 2,
       "q": "Which psalm begins with the writer lifting his eyes to the hills?",
       "answer": "Psalm 121",
       "accept": [
        ["psalm", "121"],
        ["121"]
       ],
       "ref": "Psalm 121:1",
       "choices": ["Psalm 46", "Psalm 84", "Psalm 139"],
       "by": "claude"
      },
      {
       "id": "BT1280",
       "dok": 2,
       "q": "Proverbs 31 says a good wife is worth far more than what?",
       "answer": "Rubies",
       "accept": [
        ["rubies"],
        ["jewels"],
        ["precious", "stones"],
        ["pearls"],
        ["corals"],
        ["ruby"]
       ],
       "ref": "Proverbs 31:10",
       "choices": ["Silver", "Olive oil", "Fine linen"],
       "by": "claude",
       "note": "Some translations say jewels."
      },
      {
       "id": "BT1281",
       "dok": 2,
       "q": "Which book is a collection of love poems between a man and a woman?",
       "answer": "Song of Solomon",
       "accept": [
        ["song", "solomon"],
        ["song", "songs"],
        ["canticles"]
       ],
       "ref": "Song of Solomon 1:1-4",
       "choices": ["Ecclesiastes", "Lamentations", "Ruth"],
       "by": "claude"
      },
      {
       "id": "BT1282",
       "dok": 2,
       "q": "What does Proverbs say a good name is better than?",
       "answer": "Great riches",
       "accept": [
        ["great", "riches"],
        ["riches"],
        ["wealth"],
        ["great", "wealth"],
        ["money"]
       ],
       "ref": "Proverbs 22:1",
       "choices": ["A long life", "Many children", "A large house"],
       "by": "claude"
      },
      {
       "id": "BT1283",
       "dok": 2,
       "q": "In Psalm 137, beside whose rivers did the exiles sit and weep?",
       "answer": "Babylon's",
       "accept": [
        ["babylon"]
       ],
       "ref": "Psalm 137:1",
       "choices": ["Egypt's", "Damascus's", "Assyria's"],
       "by": "claude"
      },
      {
       "id": "BT1284",
       "dok": 2,
       "q": "What did Job's wife tell him to do?",
       "answer": "Curse God and die",
       "accept": [
        ["curse", "god", "die"],
        ["curse", "god"],
        ["curse"],
        ["die"],
        ["renounce", "god"]
       ],
       "ref": "Job 2:9",
       "choices": ["Confess his sins", "Pray for healing", "Send his friends away"],
       "by": "claude"
      },
      {
       "id": "BT1285",
       "dok": 2,
       "q": "What does Psalm 19 say is sweeter than honey?",
       "answer": "God's judgments",
       "accept": [
        ["god", "judgments"],
        ["judgments"],
        ["ordinances"],
        ["rules"],
        ["decrees"],
        ["law"],
        ["gods", "law"],
        ["gods", "word"],
        ["word", "god"],
        ["laws"],
        ["judgments", "lord"],
        ["commands"]
       ],
       "ref": "Psalm 19:9-10",
       "choices": ["A brother's kindness", "The songs of angels", "A good name"],
       "by": "claude"
      },
      {
       "id": "BT1286",
       "dok": 2,
       "q": "What does Proverbs call a crown of glory when it comes to those who live rightly?",
       "answer": "Gray hair",
       "accept": [
        ["gray", "hair"],
        ["grey", "hair"],
        ["white", "hair"],
        ["hoary", "head"],
        ["gray", "head"],
        ["old", "age"]
       ],
       "ref": "Proverbs 16:31",
       "choices": ["Great riches", "A good name", "A royal robe"],
       "by": "claude"
      },
      {
       "id": "BT1287",
       "dok": 3,
       "q": "How many sheep did Job own before his troubles?",
       "answer": "7,000",
       "accept": [
        ["7", "000"],
        ["7000"],
        ["seven", "thousand"]
       ],
       "ref": "Job 1:3",
       "choices": ["500", "3,000", "14,000"],
       "by": "claude",
       "groups": ["job-sheep"]
      },
      {
       "id": "BT1288",
       "dok": 3,
       "q": "How many sheep did Job own after God restored him?",
       "answer": "14,000",
       "accept": [
        ["14", "000"],
        ["14000"],
        ["fourteen", "thousand"]
       ],
       "ref": "Job 42:12",
       "choices": ["1,000", "6,000", "7,000"],
       "by": "claude",
       "groups": ["job-sheep"]
      },
      {
       "id": "BT1289",
       "dok": 3,
       "q": "Who was the first of the three daughters born to Job after his trials?",
       "answer": "Jemimah",
       "accept": [
        ["jemimah"],
        ["jemima"]
       ],
       "ref": "Job 42:14",
       "choices": ["Keziah", "Keren-happuch", "Zeruiah"],
       "by": "claude"
      },
      {
       "id": "BT1290",
       "dok": 3,
       "q": "Which raiders took Job's oxen and donkeys?",
       "answer": "The Sabeans",
       "accept": [
        ["sabeans"],
        ["sabean"]
       ],
       "ref": "Job 1:14-15",
       "choices": ["The Chaldeans", "The Amalekites", "The Philistines"],
       "by": "claude",
       "groups": ["job-raids"]
      },
      {
       "id": "BT1291",
       "dok": 3,
       "q": "Which raiders took Job's camels?",
       "answer": "The Chaldeans",
       "accept": [
        ["chaldeans"],
        ["chaldean"]
       ],
       "ref": "Job 1:17",
       "choices": ["The Sabeans", "The Midianites", "The Amalekites"],
       "by": "claude",
       "groups": ["job-raids"]
      },
      {
       "id": "BT1292",
       "dok": 3,
       "q": "What sea creature does God describe in Job 41?",
       "answer": "Leviathan",
       "accept": [
        ["leviathan"]
       ],
       "ref": "Job 41:1",
       "choices": ["Behemoth", "Dagon", "Rahab"],
       "by": "claude"
      },
      {
       "id": "BT1293",
       "dok": 3,
       "q": "What powerful animal in Job 40 eats grass like an ox?",
       "answer": "Behemoth",
       "accept": [
        ["behemoth"]
       ],
       "ref": "Job 40:15",
       "choices": ["Leviathan", "The ostrich", "The wild donkey"],
       "by": "claude"
      },
      {
       "id": "BT1294",
       "dok": 3,
       "q": "Whose sayings are recorded in Proverbs 30?",
       "answer": "Agur",
       "accept": [
        ["agur"],
        ["agurs"],
        ["agur", "jakeh"],
        ["agur", "son", "jakeh"]
       ],
       "ref": "Proverbs 30:1",
       "choices": ["Lemuel", "Heman", "Asaph"],
       "by": "claude"
      },
      {
       "id": "BT1295",
       "dok": 3,
       "q": "Which king learned the words of Proverbs 31 from his mother?",
       "answer": "Lemuel",
       "accept": [
        ["lemuel"]
       ],
       "ref": "Proverbs 31:1",
       "choices": ["Agur", "Hezekiah", "Josiah"],
       "by": "claude"
      },
      {
       "id": "BT1296",
       "dok": 3,
       "q": "Which king's men copied out more of Solomon's proverbs?",
       "answer": "Hezekiah",
       "accept": [
        ["hezekiah"],
        ["hezekiahs"]
       ],
       "ref": "Proverbs 25:1",
       "choices": ["Josiah", "Rehoboam", "Uzziah"],
       "by": "claude"
      },
      {
       "id": "BT1297",
       "dok": 3,
       "q": "Whose name appears in the heading of Psalm 73?",
       "answer": "Asaph",
       "accept": [
        ["asaph"],
        ["asaphs"]
       ],
       "ref": "Psalm 73 superscription",
       "choices": ["Heman", "Ethan", "Jeduthun"],
       "by": "claude"
      },
      {
       "id": "BT1298",
       "dok": 3,
       "q": "Which psalm is the shortest?",
       "answer": "Psalm 117",
       "accept": [
        ["psalm", "117"],
        ["117"]
       ],
       "ref": "Psalm 117",
       "choices": ["Psalm 123", "Psalm 131", "Psalm 134"],
       "by": "claude"
      },
      {
       "id": "BT1299",
       "dok": 3,
       "q": "Which psalm begins, 'The LORD said to my Lord, sit at my right hand'?",
       "answer": "Psalm 110",
       "accept": [
        ["psalm", "110"],
        ["110"]
       ],
       "ref": "Psalm 110:1",
       "choices": ["Psalm 2", "Psalm 45", "Psalm 89"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "ot-prophets",
     "title": "The prophets",
     "subject": "ot",
     "cards": [
      {
       "id": "BT0157",
       "dok": 1,
       "q": "Who was swallowed by a great fish?",
       "answer": "Jonah",
       "accept": [
        ["jonah"],
        ["jonas"]
       ],
       "ref": "Jonah 1:17",
       "choices": ["Job", "Daniel", "Peter"],
       "groups": ["jonah", "p0157-1300"]
      },
      {
       "id": "BT0161",
       "dok": 1,
       "q": "To what city was Jonah sent to preach?",
       "answer": "Nineveh",
       "accept": [
        ["nineveh"]
       ],
       "ref": "Jonah 1:2",
       "choices": ["Babylon", "Tarshish", "Jerusalem"],
       "groups": ["jonah"]
      },
      {
       "id": "BT0165",
       "dok": 1,
       "q": "Who was thrown into a lions' den?",
       "answer": "Daniel",
       "accept": [
        ["daniel"]
       ],
       "ref": "Daniel 6:16",
       "choices": ["David", "Jonah", "Samson"],
       "groups": ["p0165-1314"]
      },
      {
       "id": "BT0169",
       "dok": 1,
       "q": "Who interpreted Nebuchadnezzar's dream?",
       "answer": "Daniel",
       "accept": [
        ["daniel"]
       ],
       "ref": "Daniel 2:26-28",
       "choices": ["Joseph", "Ezekiel", "Jeremiah"]
      },
      {
       "id": "BT0173",
       "dok": 1,
       "q": "Who were Daniel's three friends thrown into the furnace?",
       "answer": "Shadrach, Meshach, and Abednego",
       "accept": [
        ["shadrach", "meshach", "abednego"],
        ["hananiah", "mishael", "azariah"]
       ],
       "ref": "Daniel 3:19-25",
       "choices": ["Haggai, Zechariah, and Malachi", "Eliphaz, Bildad, and Zophar", "Shem, Ham, and Japheth"]
      },
      {
       "id": "BT0565",
       "dok": 2,
       "q": "Which prophet saw the Lord high and lifted up in the temple?",
       "answer": "Isaiah",
       "accept": [
        ["isaiah"]
       ],
       "ref": "Isaiah 6:1",
       "choices": ["Ezekiel", "Jeremiah", "Daniel"]
      },
      {
       "id": "BT0569",
       "dok": 2,
       "q": "Which prophet was told to buy a field during Jerusalem's siege?",
       "answer": "Jeremiah",
       "accept": [
        ["jeremiah"]
       ],
       "ref": "Jeremiah 32:6-15",
       "choices": ["Isaiah", "Ezekiel", "Hosea"]
      },
      {
       "id": "BT0573",
       "dok": 2,
       "q": "Which prophet saw a valley of dry bones?",
       "answer": "Ezekiel",
       "accept": [
        ["ezekiel"]
       ],
       "ref": "Ezekiel 37:1-14",
       "choices": ["Isaiah", "Daniel", "Joel"]
      },
      {
       "id": "BT0577",
       "dok": 2,
       "q": "Which prophet married Gomer?",
       "answer": "Hosea",
       "accept": [
        ["hosea"]
       ],
       "ref": "Hosea 1:2-3",
       "choices": ["Amos", "Micah", "Isaiah"]
      },
      {
       "id": "BT0581",
       "dok": 2,
       "q": "Which prophet proclaimed 'Let justice roll down like waters'?",
       "answer": "Amos",
       "accept": [
        ["amos"]
       ],
       "ref": "Amos 5:24",
       "choices": ["Micah", "Isaiah", "Hosea"]
      },
      {
       "id": "BT0585",
       "dok": 2,
       "q": "Which prophet was sent to Nineveh after fleeing toward Tarshish?",
       "answer": "Jonah",
       "accept": [
        ["jonah"]
       ],
       "ref": "Jonah 1:1-3",
       "choices": ["Nahum", "Obadiah", "Amos"],
       "groups": ["jonah"]
      },
      {
       "id": "BT0589",
       "dok": 2,
       "q": "Which prophet foretold a ruler from Bethlehem?",
       "answer": "Micah",
       "accept": [
        ["micah"]
       ],
       "ref": "Micah 5:2",
       "choices": ["Isaiah", "Malachi", "Zechariah"]
      },
      {
       "id": "BT0593",
       "dok": 2,
       "q": "Which prophet said the righteous shall live by faith?",
       "answer": "Habakkuk",
       "accept": [
        ["habakkuk"]
       ],
       "ref": "Habakkuk 2:4",
       "choices": ["Haggai", "Zephaniah", "Nahum"],
       "note": "Some translations say \"faithfulness\" where others say \"faith.\""
      },
      {
       "id": "BT0597",
       "dok": 2,
       "q": "Which prophet encouraged rebuilding the temple after exile?",
       "answer": "Haggai",
       "accept": [
        ["haggai"],
        ["zechariah"],
        ["zachariah"]
       ],
       "ref": "Haggai 1:7-8",
       "choices": ["Jonah", "Amos", "Hosea"],
       "note": "Zechariah also urged the rebuilding (Ezra 5:1), so Zechariah is accepted too."
      },
      {
       "id": "BT0601",
       "dok": 2,
       "q": "Which prophet saw a flying scroll?",
       "answer": "Zechariah",
       "accept": [
        ["zechariah"],
        ["zachariah"],
        ["zacharias"]
       ],
       "ref": "Zechariah 5:1-2",
       "choices": ["Daniel", "Amos", "Joel"]
      },
      {
       "id": "BT0605",
       "dok": 2,
       "q": "Which prophet challenged Israel about robbing God in tithes?",
       "answer": "Malachi",
       "accept": [
        ["malachi"]
       ],
       "ref": "Malachi 3:8",
       "choices": ["Haggai", "Micah", "Amos"]
      },
      {
       "id": "BT0913",
       "dok": 3,
       "q": "Who was the Babylonian official who released Jeremiah after Jerusalem fell?",
       "answer": "Nebuzaradan",
       "accept": [
        ["nebuzaradan"],
        ["nebuzar", "adan"]
       ],
       "ref": "Jeremiah 40:1-4",
       "choices": ["Nebuchadnezzar", "Gedaliah", "Belshazzar"],
       "groups": ["bab-b"]
      },
      {
       "id": "BT0917",
       "dok": 3,
       "q": "Who was the scribe who wrote Jeremiah's dictated scroll?",
       "answer": "Baruch",
       "accept": [
        ["baruch"]
       ],
       "ref": "Jeremiah 36:4",
       "choices": ["Ezra", "Shaphan", "Gedaliah"]
      },
      {
       "id": "BT0921",
       "dok": 3,
       "q": "Who was the Ethiopian official who rescued Jeremiah from a cistern?",
       "answer": "Ebed-melech",
       "accept": [
        ["ebedmelech"],
        ["ebed", "melech"]
       ],
       "ref": "Jeremiah 38:7-13",
       "choices": ["Baruch", "Gedaliah", "Nebuzaradan"],
       "note": "Translations say Ethiopian or Cushite."
      },
      {
       "id": "BT0925",
       "dok": 3,
       "q": "Which prophet named his son Maher-shalal-hash-baz?",
       "answer": "Isaiah",
       "accept": [
        ["isaiah"]
       ],
       "ref": "Isaiah 8:1-3",
       "choices": ["Hosea", "Jeremiah", "Ezekiel"]
      },
      {
       "id": "BT0929",
       "dok": 3,
       "q": "What was the name of Hosea's daughter?",
       "answer": "Lo-ruhamah",
       "accept": [
        ["loruhamah"],
        ["lo", "ruhamah"],
        ["no", "mercy"],
        ["not", "loved"],
        ["not", "pitied"]
       ],
       "ref": "Hosea 1:6",
       "choices": ["Lo-ammi", "Jezreel", "Gomer"],
       "note": "Some translations print the meaning of the name, such as No Mercy or Not Loved."
      },
      {
       "id": "BT0933",
       "dok": 3,
       "q": "What was the name of Hosea's son whose name meant 'not my people'?",
       "answer": "Lo-ammi",
       "accept": [
        ["loammi"],
        ["lo", "ammi"]
       ],
       "ref": "Hosea 1:8-9",
       "choices": ["Jezreel", "Lo-ruhamah", "Ichabod"],
       "note": "Some translations print the meaning in place of the name."
      },
      {
       "id": "BT0937",
       "dok": 3,
       "q": "Which prophet described a plumb line vision?",
       "answer": "Amos",
       "accept": [
        ["amos"]
       ],
       "ref": "Amos 7:7-8",
       "choices": ["Hosea", "Jonah", "Obadiah"],
       "groups": ["amos"]
      },
      {
       "id": "BT0941",
       "dok": 3,
       "q": "Which prophet described locusts, fire, and a plumb line?",
       "answer": "Amos",
       "accept": [
        ["amos"]
       ],
       "ref": "Amos 7:1-8",
       "choices": ["Joel", "Hosea", "Nahum"],
       "groups": ["amos"]
      },
      {
       "id": "BT0945",
       "dok": 3,
       "q": "Which prophet saw four horns and four craftsmen?",
       "answer": "Zechariah",
       "accept": [
        ["zechariah"],
        ["zachariah"],
        ["zacharias"]
       ],
       "ref": "Zechariah 1:18-21",
       "choices": ["Daniel", "Ezekiel", "Haggai"]
      },
      {
       "id": "BT0949",
       "dok": 3,
       "q": "Who was the high priest shown in Zechariah's vision of clean garments?",
       "answer": "Joshua son of Jehozadak",
       "accept": [
        ["joshua"],
        ["jeshua"]
       ],
       "ref": "Zechariah 3:1-5",
       "choices": ["Aaron", "Zadok", "Hilkiah"],
       "note": "Ezra and Nehemiah spell the name Jeshua."
      },
      {
       "id": "BT1300",
       "dok": 1,
       "q": "How many days was Jonah inside the fish?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"],
        ["three", "nights"],
        ["three", "days", "nights"]
       ],
       "ref": "Jonah 1:17",
       "choices": ["One", "Seven", "Forty"],
       "by": "claude",
       "groups": ["p0157-1300"]
      },
      {
       "id": "BT1301",
       "dok": 1,
       "q": "What did Daniel do three times a day, even when it was against the law?",
       "answer": "Pray",
       "accept": [
        ["pray"],
        ["prayed"],
        ["prayer"],
        ["praying"]
       ],
       "ref": "Daniel 6:10",
       "choices": ["Fast", "Sing", "Read"],
       "by": "claude"
      },
      {
       "id": "BT1302",
       "dok": 1,
       "q": "Who did Daniel say shut the lions' mouths?",
       "answer": "God's angel",
       "accept": [
        ["god", "angel"],
        ["angel"],
        ["god"],
        ["angel", "god"],
        ["angel", "lord"]
       ],
       "ref": "Daniel 6:22",
       "choices": ["The king", "The guards", "His friends"],
       "by": "claude"
      },
      {
       "id": "BT1303",
       "dok": 1,
       "q": "What did Nebuchadnezzar order everyone to worship?",
       "answer": "A golden statue",
       "accept": [
        ["golden", "statue"],
        ["statue"],
        ["image"],
        ["gold", "image"],
        ["golden", "image"],
        ["idol"],
        ["gold", "statue"],
        ["image", "gold"]
       ],
       "ref": "Daniel 3:1-6",
       "choices": ["A golden calf", "A bronze serpent", "The sun"],
       "by": "claude"
      },
      {
       "id": "BT1304",
       "dok": 1,
       "q": "What did the king see writing on the wall at the feast?",
       "answer": "A hand",
       "accept": [
        ["hand"],
        ["fingers"],
        ["mans", "hand"],
        ["human", "hand"],
        ["fingers", "hand"]
       ],
       "ref": "Daniel 5:5",
       "choices": ["An angel", "A scribe", "A seraph"],
       "by": "claude"
      },
      {
       "id": "BT1305",
       "dok": 1,
       "q": "How many people did the king see walking in the fiery furnace?",
       "answer": "Four",
       "accept": [
        ["four"],
        ["4"]
       ],
       "ref": "Daniel 3:25",
       "choices": ["Two", "Three", "Seven"],
       "by": "claude"
      },
      {
       "id": "BT1306",
       "dok": 1,
       "q": "What did God send on the sea when Jonah ran away?",
       "answer": "A storm",
       "accept": [
        ["storm"],
        ["great", "wind"],
        ["wind"],
        ["tempest"]
       ],
       "ref": "Jonah 1:4",
       "choices": ["A thick darkness", "An earthquake", "A plague"],
       "by": "claude"
      },
      {
       "id": "BT1307",
       "dok": 1,
       "q": "What did the people of Nineveh do after Jonah preached?",
       "answer": "They repented",
       "accept": [
        ["they", "repented"],
        ["repented"],
        ["repent"],
        ["turned", "evil"],
        ["fasted"],
        ["believed", "god"],
        ["believed"],
        ["turned", "from", "evil", "ways"]
       ],
       "ref": "Jonah 3:5-10",
       "choices": ["They attacked Jonah", "They ignored him", "They fled the city"],
       "by": "claude"
      },
      {
       "id": "BT1308",
       "dok": 1,
       "q": "Which prophet said a virgin would have a son named Immanuel?",
       "answer": "Isaiah",
       "accept": [
        ["isaiah"]
       ],
       "ref": "Isaiah 7:14",
       "choices": ["Jonah", "Haggai", "Hosea"],
       "by": "claude",
       "groups": ["immanuel"]
      },
      {
       "id": "BT1309",
       "dok": 1,
       "q": "What does the name Immanuel mean?",
       "answer": "God with us",
       "accept": [
        ["god", "with", "us"]
       ],
       "ref": "Matthew 1:23",
       "choices": ["God saves", "God is judge", "God is my strength"],
       "by": "claude",
       "groups": ["immanuel"]
      },
      {
       "id": "BT1310",
       "dok": 1,
       "q": "What did Daniel and his friends ask to eat instead of the king's food?",
       "answer": "Vegetables",
       "accept": [
        ["vegetables"],
        ["vegetables", "water"],
        ["veggies"],
        ["pulse"],
        ["vegetable"]
       ],
       "ref": "Daniel 1:12",
       "choices": ["Fish", "Bread and honey", "Roasted meat"],
       "by": "claude"
      },
      {
       "id": "BT1311",
       "dok": 1,
       "q": "In Isaiah's picture of peace, what animal lives with the wolf?",
       "answer": "The lamb",
       "accept": [
        ["lamb"]
       ],
       "ref": "Isaiah 11:6",
       "choices": ["The lion", "The bear", "The ox"],
       "by": "claude"
      },
      {
       "id": "BT1312",
       "dok": 1,
       "q": "In Jeremiah, God shapes Israel like clay in the hand of what worker?",
       "answer": "A potter",
       "accept": [
        ["potter"]
       ],
       "ref": "Jeremiah 18:6",
       "choices": ["A shepherd", "A builder", "A weaver"],
       "by": "claude"
      },
      {
       "id": "BT1313",
       "dok": 1,
       "q": "Isaiah says those who wait for the LORD will rise up with wings like what bird?",
       "answer": "Eagles",
       "accept": [
        ["eagles"],
        ["eagle"]
       ],
       "ref": "Isaiah 40:31",
       "choices": ["Doves", "Ravens", "Sparrows"],
       "by": "claude"
      },
      {
       "id": "BT1314",
       "dok": 2,
       "q": "Which king was tricked into sending Daniel to the lions?",
       "answer": "Darius",
       "accept": [
        ["darius"]
       ],
       "ref": "Daniel 6:9-16",
       "choices": ["Nebuchadnezzar", "Belshazzar", "Cyrus"],
       "by": "claude",
       "groups": ["p0165-1314"]
      },
      {
       "id": "BT1315",
       "dok": 2,
       "q": "Which king saw the handwriting on the wall?",
       "answer": "Belshazzar",
       "accept": [
        ["belshazzar"]
       ],
       "ref": "Daniel 5:1-5",
       "choices": ["Nebuchadnezzar", "Darius", "Cyrus"],
       "by": "claude"
      },
      {
       "id": "BT1316",
       "dok": 2,
       "q": "What Babylonian name was given to Daniel?",
       "answer": "Belteshazzar",
       "accept": [
        ["belteshazzar"]
       ],
       "ref": "Daniel 1:7",
       "choices": ["Belshazzar", "Shadrach", "Abednego"],
       "by": "claude"
      },
      {
       "id": "BT1317",
       "dok": 2,
       "q": "What ate the plant that gave Jonah shade?",
       "answer": "A worm",
       "accept": [
        ["worm"]
       ],
       "ref": "Jonah 4:7",
       "choices": ["A locust", "A goat", "A bird"],
       "by": "claude"
      },
      {
       "id": "BT1318",
       "dok": 2,
       "q": "What did Nebuchadnezzar eat when he lived like an animal?",
       "answer": "Grass",
       "accept": [
        ["grass"],
        ["grass", "like", "ox"]
       ],
       "ref": "Daniel 4:33",
       "choices": ["Honey", "Locusts", "Barley"],
       "by": "claude"
      },
      {
       "id": "BT1319",
       "dok": 2,
       "q": "What did a seraph touch to Isaiah's lips?",
       "answer": "A burning coal",
       "accept": [
        ["burning", "coal"],
        ["coal"],
        ["live", "coal"],
        ["hot", "coal"],
        ["burning", "ember"]
       ],
       "ref": "Isaiah 6:6-7",
       "choices": ["A drop of oil", "A scroll", "A cup of water"],
       "by": "claude"
      },
      {
       "id": "BT1320",
       "dok": 2,
       "q": "What did Ezekiel eat that tasted as sweet as honey?",
       "answer": "A scroll",
       "accept": [
        ["scroll"],
        ["book"],
        ["roll"]
       ],
       "ref": "Ezekiel 3:1-3",
       "choices": ["A locust", "A loaf of bread", "A fig"],
       "by": "claude"
      },
      {
       "id": "BT1321",
       "dok": 2,
       "q": "Which prophet said God would pour out his Spirit on all people?",
       "answer": "Joel",
       "accept": [
        ["joel"]
       ],
       "ref": "Joel 2:28",
       "choices": ["Amos", "Obadiah", "Nahum"],
       "by": "claude"
      },
      {
       "id": "BT1322",
       "dok": 3,
       "q": "Which book is the shortest in the Old Testament?",
       "answer": "Obadiah",
       "accept": [
        ["obadiah"]
       ],
       "ref": "Obadiah 1:1-21",
       "choices": ["Haggai", "Nahum", "Jonah"],
       "by": "claude",
       "groups": ["obadiah"]
      },
      {
       "id": "BT1323",
       "dok": 3,
       "q": "Which nation is Obadiah's message about?",
       "answer": "Edom",
       "accept": [
        ["edom"]
       ],
       "ref": "Obadiah 1:1",
       "choices": ["Moab", "Egypt", "Tyre"],
       "by": "claude",
       "groups": ["obadiah"]
      },
      {
       "id": "BT1324",
       "dok": 3,
       "q": "Which prophet's whole book is about the fall of Nineveh?",
       "answer": "Nahum",
       "accept": [
        ["nahum"]
       ],
       "ref": "Nahum 1:1",
       "choices": ["Micah", "Zephaniah", "Joel"],
       "by": "claude"
      },
      {
       "id": "BT1325",
       "dok": 3,
       "q": "Who was Isaiah's father?",
       "answer": "Amoz",
       "accept": [
        ["amoz"]
       ],
       "ref": "Isaiah 1:1",
       "choices": ["Amos", "Buzi", "Hilkiah"],
       "by": "claude"
      },
      {
       "id": "BT1326",
       "dok": 3,
       "q": "Who was Ezekiel's father?",
       "answer": "Buzi",
       "accept": [
        ["buzi"]
       ],
       "ref": "Ezekiel 1:3",
       "choices": ["Hilkiah", "Beeri", "Amoz"],
       "by": "claude"
      },
      {
       "id": "BT1327",
       "dok": 3,
       "q": "What was Jeremiah's hometown?",
       "answer": "Anathoth",
       "accept": [
        ["anathoth"]
       ],
       "ref": "Jeremiah 1:1",
       "choices": ["Tekoa", "Moresheth", "Bethel"],
       "by": "claude"
      },
      {
       "id": "BT1328",
       "dok": 3,
       "q": "What was the hometown of the prophet Amos?",
       "answer": "Tekoa",
       "accept": [
        ["tekoa"]
       ],
       "ref": "Amos 1:1",
       "choices": ["Anathoth", "Bethel", "Elkosh"],
       "by": "claude"
      },
      {
       "id": "BT1329",
       "dok": 3,
       "q": "Beside what river did Ezekiel see his first vision?",
       "answer": "Chebar",
       "accept": [
        ["chebar"],
        ["kebar"]
       ],
       "ref": "Ezekiel 1:1",
       "choices": ["Tigris", "Ulai", "Jordan"],
       "by": "claude"
      },
      {
       "id": "BT1330",
       "dok": 3,
       "q": "What was the first word written on the wall at Belshazzar's feast?",
       "answer": "Mene",
       "accept": [
        ["mene"],
        ["mene", "mene"]
       ],
       "ref": "Daniel 5:25-28",
       "choices": ["Tekel", "Peres", "Upharsin"],
       "by": "claude"
      },
      {
       "id": "BT1331",
       "dok": 3,
       "q": "How many horns did the fourth beast in Daniel's vision have at first?",
       "answer": "Ten",
       "accept": [
        ["ten"],
        ["10"]
       ],
       "ref": "Daniel 7:7",
       "choices": ["Two", "Four", "Seven"],
       "by": "claude"
      }
     ]
    }
   ]
  },
  {
   "id": "nt",
   "title": "New Testament",
   "topics": [
    {
     "id": "nt-jesus",
     "title": "Birth and ministry of Jesus",
     "subject": "nt",
     "cards": [
      {
       "id": "BT0201",
       "dok": 1,
       "q": "In what town was Jesus born?",
       "answer": "Bethlehem",
       "accept": [
        ["bethlehem"]
       ],
       "ref": "Matthew 2:1",
       "choices": ["Nazareth", "Jerusalem", "Capernaum"]
      },
      {
       "id": "BT0205",
       "dok": 1,
       "q": "Who was Jesus' mother?",
       "answer": "Mary",
       "accept": [
        ["mary"]
       ],
       "ref": "Luke 1:30-31",
       "choices": ["Elizabeth", "Martha", "Anna"],
       "groups": ["mary"]
      },
      {
       "id": "BT0209",
       "dok": 1,
       "q": "Who was Mary's husband?",
       "answer": "Joseph",
       "accept": [
        ["joseph"]
       ],
       "ref": "Matthew 1:18-24",
       "choices": ["Zechariah", "Simeon", "Cleopas"]
      },
      {
       "id": "BT0213",
       "dok": 1,
       "q": "Who announced Jesus' birth to Mary?",
       "answer": "Gabriel",
       "accept": [
        ["gabriel"]
       ],
       "ref": "Luke 1:26-31",
       "choices": ["Michael", "Simeon", "John the Baptist"],
       "groups": ["mary"]
      },
      {
       "id": "BT0217",
       "dok": 1,
       "q": "Who baptized Jesus?",
       "answer": "John the Baptist",
       "accept": [
        ["john", "baptist"],
        ["john"],
        ["baptist"],
        ["john", "baptizer"]
       ],
       "ref": "Matthew 3:13-17",
       "choices": ["Peter", "Andrew", "Elijah"]
      },
      {
       "id": "BT0221",
       "dok": 1,
       "q": "In what river was Jesus baptized?",
       "answer": "Jordan River",
       "accept": [
        ["jordan"]
       ],
       "ref": "Mark 1:9",
       "choices": ["Nile River", "Euphrates River", "Tigris River"]
      },
      {
       "id": "BT0225",
       "dok": 1,
       "q": "How many apostles did Jesus appoint?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Mark 3:13-19",
       "choices": ["Seven", "Ten", "Forty"]
      },
      {
       "id": "BT0237",
       "dok": 1,
       "q": "Which disciple was a tax collector before following Jesus?",
       "answer": "Matthew",
       "accept": [
        ["matthew"],
        ["levi"]
       ],
       "ref": "Matthew 9:9",
       "choices": ["Peter", "Andrew", "Thomas"],
       "note": "Mark and Luke call this tax collector Levi."
      },
      {
       "id": "BT0241",
       "dok": 1,
       "q": "Who was the brother of Simon Peter?",
       "answer": "Andrew",
       "accept": [
        ["andrew"]
       ],
       "ref": "John 1:40",
       "choices": ["James", "John", "Philip"]
      },
      {
       "id": "BT0245",
       "dok": 1,
       "q": "Who climbed a sycamore tree to see Jesus?",
       "answer": "Zacchaeus",
       "accept": [
        ["zacchaeus"],
        ["zaccheus"],
        ["zacheus"],
        ["zacchaeous"]
       ],
       "ref": "Luke 19:1-4",
       "choices": ["Nicodemus", "Bartimaeus", "Lazarus"],
       "note": "Most modern translations say sycamore fig."
      },
      {
       "id": "BT0249",
       "dok": 1,
       "q": "Who was raised from the dead after four days in a tomb?",
       "answer": "Lazarus",
       "accept": [
        ["lazarus"]
       ],
       "ref": "John 11:17,43-44",
       "choices": ["Jairus", "Bartimaeus", "Stephen"]
      },
      {
       "id": "BT0253",
       "dok": 1,
       "q": "Who were Lazarus' sisters?",
       "answer": "Mary and Martha",
       "accept": [
        ["mary", "martha"]
       ],
       "ref": "John 11:1-2",
       "choices": ["Mary and Elizabeth", "Ruth and Naomi", "Rachel and Leah"],
       "groups": ["p0253-1348"]
      },
      {
       "id": "BT0257",
       "dok": 1,
       "q": "At what village did Jesus turn water into wine?",
       "answer": "Cana",
       "accept": [
        ["cana"]
       ],
       "ref": "John 2:1-11",
       "choices": ["Capernaum", "Bethany", "Nazareth"]
      },
      {
       "id": "BT0261",
       "dok": 1,
       "q": "What did Jesus use to feed five thousand men?",
       "answer": "Five loaves and two fish",
       "accept": [
        ["five", "loaves", "two", "fish"],
        ["5", "loaves", "2", "fish"],
        ["five", "bread", "two", "fish"],
        ["5", "bread", "2", "fish"]
       ],
       "ref": "Matthew 14:17-21",
       "choices": ["Seven loaves and a few fish", "Two loaves and five fish", "Twelve baskets of bread"]
      },
      {
       "id": "BT0265",
       "dok": 1,
       "q": "On what sea did Jesus walk?",
       "answer": "Sea of Galilee",
       "accept": [
        ["galilee"],
        ["tiberias"],
        ["gennesaret"],
        ["kinneret"]
       ],
       "ref": "Matthew 14:24-26",
       "choices": ["Dead Sea", "Red Sea", "Mediterranean Sea"],
       "note": "John calls it the Sea of Tiberias, and Luke calls it the Lake of Gennesaret."
      },
      {
       "id": "BT0269",
       "dok": 1,
       "q": "Who walked briefly on water toward Jesus?",
       "answer": "Peter",
       "accept": [
        ["peter"],
        ["simon"],
        ["cephas"]
       ],
       "ref": "Matthew 14:28-31",
       "choices": ["John", "James", "Andrew"]
      },
      {
       "id": "BT0273",
       "dok": 1,
       "q": "Which prayer begins 'Our Father in heaven'?",
       "answer": "The Lord's Prayer",
       "accept": [
        ["lord", "prayer"],
        ["lords", "prayer"],
        ["our", "father"],
        ["pater", "noster"],
        ["model", "prayer"]
       ],
       "ref": "Matthew 6:9-13",
       "choices": ["The Beatitudes", "The Magnificat", "The Great Commission"],
       "note": "The wording changes by translation, for example \"Our Father which art in heaven.\""
      },
      {
       "id": "BT0277",
       "dok": 1,
       "q": "What parable features a son who returns after squandering his inheritance?",
       "answer": "The prodigal son",
       "accept": [
        ["prodigal"],
        ["lost", "son"]
       ],
       "ref": "Luke 15:11-32",
       "choices": ["The good Samaritan", "The lost sheep", "The sower"]
      },
      {
       "id": "BT0281",
       "dok": 1,
       "q": "What parable features a traveler helped by a Samaritan?",
       "answer": "The good Samaritan",
       "accept": [
        ["samaritan"]
       ],
       "ref": "Luke 10:30-37",
       "choices": ["The prodigal son", "The sower", "The rich man and Lazarus"],
       "groups": ["samaritan"]
      },
      {
       "id": "BT0381",
       "dok": 1,
       "q": "Who was the father of John the Baptist?",
       "answer": "Zechariah",
       "accept": [
        ["zechariah"],
        ["zacharias"],
        ["zachariah"],
        ["zachary"]
       ],
       "ref": "Luke 1:13",
       "choices": ["Joseph", "Simeon", "Zebedee"],
       "note": "The King James Version spells the name Zacharias."
      },
      {
       "id": "BT0385",
       "dok": 1,
       "q": "Who was the mother of John the Baptist?",
       "answer": "Elizabeth",
       "accept": [
        ["elizabeth"],
        ["elisabeth"]
       ],
       "ref": "Luke 1:57-60",
       "choices": ["Mary", "Anna", "Martha"]
      },
      {
       "id": "BT0613",
       "dok": 2,
       "q": "Which Gospel opens with a genealogy of Jesus that starts from Abraham?",
       "answer": "Matthew",
       "accept": [
        ["matthew"]
       ],
       "ref": "Matthew 1:1-17",
       "choices": ["Mark", "Luke", "John"]
      },
      {
       "id": "BT0617",
       "dok": 2,
       "q": "Which Gospel opens with 'In the beginning was the Word'?",
       "answer": "John",
       "accept": [
        ["john"]
       ],
       "ref": "John 1:1",
       "choices": ["Matthew", "Mark", "Luke"]
      },
      {
       "id": "BT0621",
       "dok": 2,
       "q": "Which Gospel begins with the ministry of John the Baptist and no infancy narrative?",
       "answer": "Mark",
       "accept": [
        ["mark"]
       ],
       "ref": "Mark 1:1-4",
       "choices": ["Matthew", "Luke"]
      },
      {
       "id": "BT0625",
       "dok": 2,
       "q": "Which Gospel includes the parable of the good Samaritan?",
       "answer": "Luke",
       "accept": [
        ["luke"]
       ],
       "ref": "Luke 10:25-37",
       "choices": ["Matthew", "Mark", "John"],
       "groups": ["samaritan"]
      },
      {
       "id": "BT0629",
       "dok": 2,
       "q": "Who visited Jesus by night in John 3?",
       "answer": "Nicodemus",
       "accept": [
        ["nicodemus"]
       ],
       "ref": "John 3:1-2",
       "choices": ["Zacchaeus", "Joseph of Arimathea", "Gamaliel"]
      },
      {
       "id": "BT0637",
       "dok": 2,
       "q": "What was the name of the well where Jesus spoke to a Samaritan woman?",
       "answer": "Jacob's well",
       "accept": [
        ["jacob"],
        ["jacobs"]
       ],
       "ref": "John 4:6",
       "choices": ["Joseph's well", "David's well", "Isaac's well"]
      },
      {
       "id": "BT0641",
       "dok": 2,
       "q": "What pool is associated with the healing of a man ill for 38 years?",
       "answer": "Bethesda",
       "accept": [
        ["bethesda"],
        ["bethzatha"],
        ["bethsaida"]
       ],
       "ref": "John 5:2-9",
       "choices": ["Siloam", "Gihon", "Kidron"],
       "note": "Some manuscripts and translations spell it Bethzatha or Bethsaida."
      },
      {
       "id": "BT0645",
       "dok": 2,
       "q": "What pool did Jesus send the man born blind to wash in?",
       "answer": "Siloam",
       "accept": [
        ["siloam"]
       ],
       "ref": "John 9:7",
       "choices": ["Bethesda", "Gihon", "Kidron"]
      },
      {
       "id": "BT0725",
       "dok": 2,
       "q": "Who was the father of the apostles James and John?",
       "answer": "Zebedee",
       "accept": [
        ["zebedee"]
       ],
       "ref": "Mark 1:19-20",
       "choices": ["Alphaeus", "Jonah", "Zechariah"]
      },
      {
       "id": "BT0729",
       "dok": 2,
       "q": "What nickname did Jesus give James and John?",
       "answer": "Sons of Thunder",
       "accept": [
        ["thunder"],
        ["boanerges"]
       ],
       "ref": "Mark 3:17",
       "choices": ["Fishers of Men", "The Rock", "Sons of Encouragement"]
      },
      {
       "id": "BT0733",
       "dok": 2,
       "q": "Which disciple was also called Didymus?",
       "answer": "Thomas",
       "accept": [
        ["thomas"]
       ],
       "ref": "John 11:16",
       "choices": ["Bartholomew", "Thaddaeus", "Matthew"],
       "note": "Didymus is Greek for twin, and some translations print \"the Twin.\""
      },
      {
       "id": "BT1332",
       "dok": 1,
       "q": "What did the wise men follow to find Jesus?",
       "answer": "A star",
       "accept": [
        ["star"]
       ],
       "ref": "Matthew 2:2,9",
       "choices": ["An angel", "A cloud", "A dove"],
       "by": "claude"
      },
      {
       "id": "BT1333",
       "dok": 1,
       "q": "Where did Mary lay Jesus after he was born?",
       "answer": "In a manger",
       "accept": [
        ["in", "manger"],
        ["manger"],
        ["feeding", "trough"],
        ["trough"]
       ],
       "ref": "Luke 2:7",
       "choices": ["In a basket", "In a cradle", "In the temple"],
       "by": "claude"
      },
      {
       "id": "BT1334",
       "dok": 1,
       "q": "Who heard about Jesus' birth from angels in the fields?",
       "answer": "Shepherds",
       "accept": [
        ["shepherds"],
        ["shepherd"]
       ],
       "ref": "Luke 2:8-14",
       "choices": ["Fishermen", "Soldiers", "Priests"],
       "by": "claude"
      },
      {
       "id": "BT1335",
       "dok": 1,
       "q": "What three gifts did the wise men bring?",
       "answer": "Gold, frankincense, and myrrh",
       "accept": [
        ["gold", "frankincense", "myrrh"],
        ["gold", "incense", "myrrh"]
       ],
       "ref": "Matthew 2:11",
       "choices": ["Silver, silk, and spices", "Gold, oil, and wine", "Bread, honey, and figs"],
       "by": "claude"
      },
      {
       "id": "BT1336",
       "dok": 1,
       "q": "In what town did Jesus grow up?",
       "answer": "Nazareth",
       "accept": [
        ["nazareth"]
       ],
       "ref": "Luke 4:16",
       "choices": ["Bethlehem", "Capernaum", "Jericho"],
       "by": "claude"
      },
      {
       "id": "BT1337",
       "dok": 1,
       "q": "What work did Peter and Andrew do before they followed Jesus?",
       "answer": "Fishing",
       "accept": [
        ["fishing"],
        ["fishermen"],
        ["fisherman"],
        ["fishers"],
        ["fished"],
        ["fish"]
       ],
       "ref": "Matthew 4:18",
       "choices": ["Carpentry", "Tent making", "Tax collecting"],
       "by": "claude"
      },
      {
       "id": "BT1338",
       "dok": 1,
       "q": "How many days did Jesus fast in the wilderness?",
       "answer": "Forty",
       "accept": [
        ["forty"],
        ["40"],
        ["forty", "days"]
       ],
       "ref": "Matthew 4:1-2",
       "choices": ["Three", "Seven", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1339",
       "dok": 1,
       "q": "What did Jesus calm by speaking to it from a boat?",
       "answer": "A storm",
       "accept": [
        ["storm"],
        ["wind"],
        ["sea"],
        ["waves"],
        ["wind", "waves"],
        ["wind", "sea"]
       ],
       "ref": "Mark 4:37-39",
       "choices": ["An evil spirit", "An angry crowd", "A herd of pigs"],
       "by": "claude"
      },
      {
       "id": "BT1340",
       "dok": 2,
       "q": "Which king tried to have the baby Jesus killed?",
       "answer": "Herod",
       "accept": [
        ["herod"],
        ["king", "herod"],
        ["herod", "great"]
       ],
       "ref": "Matthew 2:13-16",
       "choices": ["Pilate", "Agrippa", "Caesar"],
       "by": "claude"
      },
      {
       "id": "BT1341",
       "dok": 2,
       "q": "To what country did Joseph take Mary and Jesus to keep them safe?",
       "answer": "Egypt",
       "accept": [
        ["egypt"]
       ],
       "ref": "Matthew 2:13-14",
       "choices": ["Syria", "Persia", "Greece"],
       "by": "claude"
      },
      {
       "id": "BT1342",
       "dok": 2,
       "q": "How old was Jesus when he stayed behind at the temple?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Luke 2:42-46",
       "choices": ["Seven", "Eighteen", "Thirty"],
       "by": "claude"
      },
      {
       "id": "BT1343",
       "dok": 2,
       "q": "Which three disciples saw Jesus transfigured on the mountain?",
       "answer": "Peter, James, and John",
       "accept": [
        ["peter", "james", "john"]
       ],
       "ref": "Matthew 17:1-2",
       "choices": ["Andrew, Philip, and Thomas", "Matthew, Thomas, and Simon", "Peter, Andrew, and Philip"],
       "by": "claude",
       "groups": ["transfig"]
      },
      {
       "id": "BT1344",
       "dok": 2,
       "q": "Which two men appeared with Jesus when he was transfigured?",
       "answer": "Moses and Elijah",
       "accept": [
        ["moses", "elijah"],
        ["moses", "elias"]
       ],
       "ref": "Matthew 17:3",
       "choices": ["Abraham and Isaac", "David and Solomon", "Isaiah and Jeremiah"],
       "by": "claude",
       "groups": ["transfig"]
      },
      {
       "id": "BT1345",
       "dok": 2,
       "q": "Which synagogue leader asked Jesus to heal his daughter?",
       "answer": "Jairus",
       "accept": [
        ["jairus"]
       ],
       "ref": "Mark 5:22-23",
       "choices": ["Zacchaeus", "Cornelius", "Nicodemus"],
       "by": "claude"
      },
      {
       "id": "BT1346",
       "dok": 2,
       "q": "In the parable of the sower, what does the seed stand for?",
       "answer": "The word of God",
       "accept": [
        ["word", "god"],
        ["word"],
        ["gods", "word"]
       ],
       "ref": "Luke 8:11",
       "choices": ["Good works", "Faith", "The kingdom of heaven"],
       "by": "claude"
      },
      {
       "id": "BT1347",
       "dok": 2,
       "q": "Jesus healed ten men with leprosy. How many came back to thank him?",
       "answer": "One",
       "accept": [
        ["one"],
        ["1"]
       ],
       "ref": "Luke 17:12-16",
       "choices": ["Two", "Five", "Nine"],
       "by": "claude"
      },
      {
       "id": "BT1348",
       "dok": 2,
       "q": "In what village did Mary, Martha and Lazarus live?",
       "answer": "Bethany",
       "accept": [
        ["bethany"]
       ],
       "ref": "John 11:1",
       "choices": ["Bethphage", "Cana", "Emmaus"],
       "by": "claude",
       "groups": ["p0253-1348"]
      },
      {
       "id": "BT1349",
       "dok": 3,
       "q": "Which man in the temple was promised he would see the Christ before he died?",
       "answer": "Simeon",
       "accept": [
        ["simeon"]
       ],
       "ref": "Luke 2:25-26",
       "choices": ["Zechariah", "Nicodemus", "Gamaliel"],
       "by": "claude"
      },
      {
       "id": "BT1350",
       "dok": 3,
       "q": "Which prophetess saw the baby Jesus in the temple?",
       "answer": "Anna",
       "accept": [
        ["anna"]
       ],
       "ref": "Luke 2:36-38",
       "choices": ["Huldah", "Joanna", "Susanna"],
       "by": "claude"
      },
      {
       "id": "BT1351",
       "dok": 3,
       "q": "Which Roman emperor ordered the census before Jesus was born?",
       "answer": "Caesar Augustus",
       "accept": [
        ["caesar", "augustus"],
        ["augustus"]
       ],
       "ref": "Luke 2:1",
       "choices": ["Tiberius Caesar", "Claudius Caesar", "Nero Caesar"],
       "by": "claude"
      },
      {
       "id": "BT1352",
       "dok": 3,
       "q": "Who was governor of Syria at the time of the census in Luke 2?",
       "answer": "Quirinius",
       "accept": [
        ["quirinius"],
        ["cyrenius"]
       ],
       "ref": "Luke 2:2",
       "choices": ["Felix", "Festus", "Gallio"],
       "by": "claude"
      },
      {
       "id": "BT1353",
       "dok": 3,
       "q": "Whom did Jesus see under a fig tree before they met?",
       "answer": "Nathanael",
       "accept": [
        ["nathanael"],
        ["nathaniel"]
       ],
       "ref": "John 1:47-48",
       "choices": ["Philip", "Andrew", "Thomas"],
       "by": "claude",
       "groups": ["nathanael"]
      },
      {
       "id": "BT1354",
       "dok": 3,
       "q": "Which disciple brought Nathanael to Jesus?",
       "answer": "Philip",
       "accept": [
        ["philip"],
        ["phillip"]
       ],
       "ref": "John 1:45",
       "choices": ["Andrew", "Peter", "James"],
       "by": "claude",
       "groups": ["nathanael"]
      },
      {
       "id": "BT1355",
       "dok": 3,
       "q": "What was the name of the blind beggar Jesus healed near Jericho?",
       "answer": "Bartimaeus",
       "accept": [
        ["bartimaeus"],
        ["bartimeus"]
       ],
       "ref": "Mark 10:46-52",
       "choices": ["Malchus", "Barabbas", "Zacchaeus"],
       "by": "claude"
      },
      {
       "id": "BT1356",
       "dok": 3,
       "q": "What name did the demons give when Jesus asked in the land of the Gerasenes?",
       "answer": "Legion",
       "accept": [
        ["legion"]
       ],
       "ref": "Mark 5:9",
       "choices": ["Beelzebul", "Apollyon", "Mammon"],
       "by": "claude",
       "groups": ["legion"]
      },
      {
       "id": "BT1357",
       "dok": 3,
       "q": "About how many pigs ran into the sea after Jesus cast out the demons?",
       "answer": "2,000",
       "accept": [
        ["2", "000"],
        ["2000"],
        ["two", "thousand"]
       ],
       "ref": "Mark 5:13",
       "choices": ["200", "500", "5,000"],
       "by": "claude",
       "groups": ["legion"]
      },
      {
       "id": "BT1358",
       "dok": 3,
       "q": "What do the words 'Talitha cumi' mean?",
       "answer": "Little girl, get up",
       "accept": [
        ["little", "girl", "get", "up"],
        ["girl", "get", "up"],
        ["girl", "arise"],
        ["damsel", "arise"],
        ["little", "girl", "arise"],
        ["child", "arise"],
        ["young", "lady", "get", "up"],
        ["arise"],
        ["get", "up"],
        ["little", "girl", "rise"]
       ],
       "ref": "Mark 5:41",
       "choices": ["Be opened", "Peace, be still", "Your sins are forgiven"],
       "by": "claude"
      },
      {
       "id": "BT1359",
       "dok": 3,
       "q": "What does the word 'Ephphatha' mean?",
       "answer": "Be opened",
       "accept": [
        ["be", "opened"],
        ["opened"],
        ["open"]
       ],
       "ref": "Mark 7:34",
       "choices": ["Be clean", "Be still", "Be strong"],
       "by": "claude"
      },
      {
       "id": "BT1360",
       "dok": 3,
       "q": "How many baskets of leftovers were there after Jesus fed the four thousand?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"]
       ],
       "ref": "Mark 8:8-9",
       "choices": ["Three", "Five", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1361",
       "dok": 3,
       "q": "What does the name Cephas mean?",
       "answer": "Rock",
       "accept": [
        ["rock"],
        ["stone"],
        ["peter"]
       ],
       "ref": "John 1:42",
       "choices": ["Fisherman", "Lion", "Shepherd"],
       "by": "claude",
       "groups": ["cephas"]
      },
      {
       "id": "BT1362",
       "dok": 3,
       "q": "What was the name of Simon Peter's father?",
       "answer": "Jonah",
       "accept": [
        ["jonah"],
        ["john"],
        ["jona"],
        ["jonas"],
        ["jonah", "john"]
       ],
       "ref": "Matthew 16:17; John 1:42",
       "choices": ["Zebedee", "Alphaeus", "Cleopas"],
       "by": "claude",
       "groups": ["cephas"],
       "note": "Some translations of John's Gospel call him John."
      },
      {
       "id": "BT1363",
       "dok": 3,
       "q": "Near what city did Peter tell Jesus, 'You are the Christ'?",
       "answer": "Caesarea Philippi",
       "accept": [
        ["caesarea", "philippi"]
       ],
       "ref": "Matthew 16:13-16",
       "choices": ["Capernaum", "Bethsaida", "Tiberias"],
       "by": "claude"
      },
      {
       "id": "BT1364",
       "dok": 3,
       "q": "Where did Jesus tell Peter to find a coin for the temple tax?",
       "answer": "In a fish's mouth",
       "accept": [
        ["in", "fish", "mouth"],
        ["fish"],
        ["fish", "mouth"],
        ["mouth", "fish"]
       ],
       "ref": "Matthew 17:27",
       "choices": ["In a clay jar", "In a plowed field", "At the temple gate"],
       "by": "claude"
      },
      {
       "id": "BT1365",
       "dok": 3,
       "q": "For how many years had the woman been bleeding before she touched Jesus' clothes?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Mark 5:25-29",
       "choices": ["Seven", "Eighteen", "Thirty-eight"],
       "by": "claude"
      },
      {
       "id": "BT1366",
       "dok": 3,
       "q": "Which follower of Jesus was the wife of Herod's steward Chuza?",
       "answer": "Joanna",
       "accept": [
        ["joanna"]
       ],
       "ref": "Luke 8:3",
       "choices": ["Susanna", "Salome", "Herodias"],
       "by": "claude"
      },
      {
       "id": "BT1367",
       "dok": 3,
       "q": "Whose wife had Herodias been before she married Herod?",
       "answer": "Philip's",
       "accept": [
        ["philip"],
        ["phillip"],
        ["herod", "philip"]
       ],
       "ref": "Mark 6:17",
       "choices": ["Archelaus's", "Agrippa's", "Chuza's"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "nt-passion",
     "title": "The cross and the resurrection",
     "subject": "nt",
     "cards": [
      {
       "id": "BT0229",
       "dok": 1,
       "q": "Which disciple denied Jesus three times?",
       "answer": "Peter",
       "accept": [
        ["peter"],
        ["simon"],
        ["cephas"]
       ],
       "ref": "Luke 22:54-62",
       "choices": ["Judas Iscariot", "Thomas", "John"]
      },
      {
       "id": "BT0233",
       "dok": 1,
       "q": "Which disciple betrayed Jesus?",
       "answer": "Judas Iscariot",
       "accept": [
        ["judas"]
       ],
       "ref": "Matthew 26:14-16",
       "choices": ["Peter", "Thomas", "Matthew"]
      },
      {
       "id": "BT0285",
       "dok": 1,
       "q": "What animal did Jesus ride into Jerusalem?",
       "answer": "Donkey",
       "accept": [
        ["donkey"],
        ["colt"],
        ["ass"],
        ["foal"],
        ["donkeys"]
       ],
       "ref": "Matthew 21:1-7",
       "choices": ["Horse", "Camel", "Ox"],
       "note": "Matthew mentions a donkey and a colt. Mark, Luke and John mention one young donkey.",
       "groups": ["p0285-1410"]
      },
      {
       "id": "BT0289",
       "dok": 1,
       "q": "Where did Jesus pray before his arrest?",
       "answer": "Gethsemane",
       "accept": [
        ["gethsemane"],
        ["mount", "olives"],
        ["olivet"]
       ],
       "ref": "Matthew 26:36",
       "choices": ["Golgotha", "Bethany", "The temple courts"]
      },
      {
       "id": "BT0293",
       "dok": 1,
       "q": "Who ordered Jesus' crucifixion under Roman authority?",
       "answer": "Pontius Pilate",
       "accept": [
        ["pilate"]
       ],
       "ref": "Mark 15:15",
       "choices": ["Herod Antipas", "Caiaphas", "Caesar Augustus"]
      },
      {
       "id": "BT0297",
       "dok": 1,
       "q": "At what place was Jesus crucified?",
       "answer": "Golgotha",
       "accept": [
        ["golgotha"],
        ["calvary"],
        ["skull"]
       ],
       "ref": "Mark 15:22",
       "choices": ["Gethsemane", "Bethany", "Bethesda"],
       "note": "The King James Version of Luke 23:33 uses the Latin name, Calvary."
      },
      {
       "id": "BT0301",
       "dok": 1,
       "q": "Who asked Pilate for Jesus' body?",
       "answer": "Joseph of Arimathea",
       "accept": [
        ["joseph", "arimathea"],
        ["joseph"],
        ["arimathea"]
       ],
       "ref": "Mark 15:43",
       "choices": ["Nicodemus", "Simon of Cyrene", "Peter"]
      },
      {
       "id": "BT0305",
       "dok": 1,
       "q": "On which day after his burial did Jesus rise?",
       "answer": "The third day",
       "accept": [
        ["third"],
        ["3rd"],
        ["3"],
        ["three"]
       ],
       "ref": "Luke 24:6-7",
       "choices": ["The second day", "The seventh day", "The fortieth day"]
      },
      {
       "id": "BT0309",
       "dok": 1,
       "q": "Who first encountered the risen Jesus in John's Gospel?",
       "answer": "Mary Magdalene",
       "accept": [
        ["mary", "magdalene"],
        ["magdalene"],
        ["mary", "magdala"]
       ],
       "ref": "John 20:14-18",
       "choices": ["Peter", "Mary the mother of Jesus", "Thomas"],
       "note": "The four Gospels describe the first appearances differently. This question follows John.",
       "groups": ["p0309-1390"]
      },
      {
       "id": "BT0313",
       "dok": 1,
       "q": "Who doubted until he saw Jesus' wounds?",
       "answer": "Thomas",
       "accept": [
        ["thomas"],
        ["didymus"]
       ],
       "ref": "John 20:24-29",
       "choices": ["Peter", "Philip", "Andrew"]
      },
      {
       "id": "BT0633",
       "dok": 2,
       "q": "Which Pharisee helped prepare Jesus' body for burial?",
       "answer": "Nicodemus",
       "accept": [
        ["nicodemus"]
       ],
       "ref": "John 19:39",
       "choices": ["Gamaliel", "Caiaphas", "Simon the Pharisee"],
       "groups": ["p0633-1405"]
      },
      {
       "id": "BT1368",
       "dok": 1,
       "q": "How many pieces of silver was Judas paid?",
       "answer": "Thirty",
       "accept": [
        ["thirty"],
        ["30"]
       ],
       "ref": "Matthew 26:15",
       "choices": ["Ten", "Twelve", "Fifty"],
       "by": "claude"
      },
      {
       "id": "BT1369",
       "dok": 1,
       "q": "What two things did Jesus share at the Last Supper as signs of his body and blood?",
       "answer": "Bread and wine",
       "accept": [
        ["bread", "wine"],
        ["bread", "cup"],
        ["bread"]
       ],
       "ref": "Matthew 26:26-29",
       "choices": ["Fish and honey", "Lamb and herbs", "Oil and water"],
       "by": "claude"
      },
      {
       "id": "BT1370",
       "dok": 1,
       "q": "What did the soldiers put on Jesus' head?",
       "answer": "A crown of thorns",
       "accept": [
        ["crown", "thorns"],
        ["thorns"],
        ["crown"]
       ],
       "ref": "Matthew 27:29",
       "choices": ["A linen cloth", "A golden helmet", "An olive wreath"],
       "by": "claude"
      },
      {
       "id": "BT1371",
       "dok": 1,
       "q": "How many men were crucified beside Jesus?",
       "answer": "Two",
       "accept": [
        ["two"],
        ["2"]
       ],
       "ref": "Matthew 27:38",
       "choices": ["One", "Three", "Seven"],
       "by": "claude"
      },
      {
       "id": "BT1372",
       "dok": 1,
       "q": "What kind of branches did the crowd carry when Jesus came into Jerusalem?",
       "answer": "Palm branches",
       "accept": [
        ["palm", "branches"],
        ["palm"],
        ["palms"]
       ],
       "ref": "John 12:13",
       "choices": ["Fig branches", "Olive branches", "Cedar branches"],
       "by": "claude"
      },
      {
       "id": "BT1373",
       "dok": 1,
       "q": "What had been rolled away from Jesus' tomb?",
       "answer": "The stone",
       "accept": [
        ["stone"],
        ["rock"]
       ],
       "ref": "Mark 16:3-4",
       "choices": ["The wooden door", "The iron gate", "The altar"],
       "by": "claude"
      },
      {
       "id": "BT1374",
       "dok": 1,
       "q": "What bird crowed after Peter denied Jesus?",
       "answer": "A rooster",
       "accept": [
        ["rooster"],
        ["cock"],
        ["cockerel"]
       ],
       "ref": "Matthew 26:74-75",
       "choices": ["A raven", "A dove", "An eagle"],
       "by": "claude"
      },
      {
       "id": "BT1375",
       "dok": 1,
       "q": "Which prisoner did the crowd choose to free instead of Jesus?",
       "answer": "Barabbas",
       "accept": [
        ["barabbas"]
       ],
       "ref": "Matthew 27:20-26",
       "choices": ["Malchus", "Bartimaeus", "Cleopas"],
       "by": "claude"
      },
      {
       "id": "BT1376",
       "dok": 1,
       "q": "How did Judas show the crowd which man was Jesus?",
       "answer": "With a kiss",
       "accept": [
        ["with", "kiss"],
        ["kiss"],
        ["kissed"],
        ["kissed", "him"]
       ],
       "ref": "Matthew 26:48-49",
       "choices": ["By pointing at him", "By calling his name", "By taking his hand"],
       "by": "claude"
      },
      {
       "id": "BT1377",
       "dok": 2,
       "q": "Who was made to carry Jesus' cross?",
       "answer": "Simon of Cyrene",
       "accept": [
        ["simon", "cyrene"],
        ["simon"],
        ["simon", "cyrenian"]
       ],
       "ref": "Mark 15:21",
       "choices": ["Joseph of Arimathea", "Nicodemus", "John Mark"],
       "by": "claude",
       "groups": ["cyrene"]
      },
      {
       "id": "BT1378",
       "dok": 2,
       "q": "In how many languages was the sign on the cross written?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"]
       ],
       "ref": "John 19:20",
       "choices": ["One", "Two", "Four"],
       "by": "claude",
       "groups": ["cross-sign"]
      },
      {
       "id": "BT1379",
       "dok": 2,
       "q": "What did the sign on the cross say Jesus was king of?",
       "answer": "The Jews",
       "accept": [
        ["jews"],
        ["king", "jews"]
       ],
       "ref": "John 19:19",
       "choices": ["The Romans", "The Galileans", "The Samaritans"],
       "by": "claude",
       "groups": ["cross-sign"]
      },
      {
       "id": "BT1380",
       "dok": 2,
       "q": "How did the soldiers decide who would get Jesus' tunic?",
       "answer": "They cast lots",
       "accept": [
        ["they", "cast", "lots"],
        ["lots"],
        ["cast", "lots"],
        ["casting", "lots"],
        ["drew", "lots"],
        ["gambled"],
        ["dice"]
       ],
       "ref": "John 19:23-24",
       "choices": ["The centurion chose", "They gave it to Pilate", "They tore it into pieces"],
       "by": "claude"
      },
      {
       "id": "BT1381",
       "dok": 2,
       "q": "What did Jesus wash at the Last Supper?",
       "answer": "The disciples' feet",
       "accept": [
        ["disciples", "feet"],
        ["feet"],
        ["feet", "disciples"],
        ["their", "feet"]
       ],
       "ref": "John 13:5",
       "choices": ["The disciples' hands", "The Passover cup", "The disciples' robes"],
       "by": "claude",
       "groups": ["p1381-1413"]
      },
      {
       "id": "BT1382",
       "dok": 2,
       "q": "What did Pilate wash in front of the crowd?",
       "answer": "His hands",
       "accept": [
        ["his", "hands"],
        ["hands"]
       ],
       "ref": "Matthew 27:24",
       "choices": ["His feet", "His face", "His robe"],
       "by": "claude"
      },
      {
       "id": "BT1383",
       "dok": 2,
       "q": "What tore in two when Jesus died?",
       "answer": "The temple curtain",
       "accept": [
        ["temple", "curtain"],
        ["curtain"],
        ["veil"],
        ["curtain", "temple"],
        ["veil", "temple"]
       ],
       "ref": "Matthew 27:51",
       "choices": ["The high priest's robe", "The scroll of the law", "The robe of Jesus"],
       "by": "claude"
      },
      {
       "id": "BT1384",
       "dok": 2,
       "q": "Which high priest questioned Jesus on the night of his arrest?",
       "answer": "Caiaphas",
       "accept": [
        ["caiaphas"],
        ["annas"]
       ],
       "ref": "Matthew 26:57-65",
       "choices": ["Eliashib", "Zechariah", "Hilkiah"],
       "by": "claude"
      },
      {
       "id": "BT1385",
       "dok": 2,
       "q": "What does the name Golgotha mean?",
       "answer": "Place of a skull",
       "accept": [
        ["place", "skull"],
        ["skull"],
        ["skull", "place"]
       ],
       "ref": "Matthew 27:33",
       "choices": ["Place of tears", "Hill of olives", "Field of blood"],
       "by": "claude"
      },
      {
       "id": "BT1386",
       "dok": 2,
       "q": "What was the field bought with Judas's silver called?",
       "answer": "The Field of Blood",
       "accept": [
        ["field", "blood"],
        ["blood"],
        ["akeldama"],
        ["hakeldama"],
        ["potters", "field"]
       ],
       "ref": "Matthew 27:7-8",
       "choices": ["The Valley of Tears", "The Garden of Stones", "The Hill of Shame"],
       "by": "claude"
      },
      {
       "id": "BT1387",
       "dok": 2,
       "q": "To what village were two followers walking when the risen Jesus joined them?",
       "answer": "Emmaus",
       "accept": [
        ["emmaus"]
       ],
       "ref": "Luke 24:13-15",
       "choices": ["Bethany", "Bethphage", "Cana"],
       "by": "claude",
       "groups": ["emmaus"]
      },
      {
       "id": "BT1388",
       "dok": 2,
       "q": "For how many hours was the land dark while Jesus was on the cross?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"]
       ],
       "ref": "Mark 15:33",
       "choices": ["One", "Six", "Twelve"],
       "by": "claude"
      },
      {
       "id": "BT1389",
       "dok": 2,
       "q": "What was in the sponge lifted to Jesus on the cross?",
       "answer": "Sour wine",
       "accept": [
        ["sour", "wine"],
        ["vinegar"],
        ["wine"],
        ["wine", "vinegar"]
       ],
       "ref": "John 19:29",
       "choices": ["Water", "Milk", "Honey"],
       "by": "claude"
      },
      {
       "id": "BT1390",
       "dok": 2,
       "q": "Whom did Mary Magdalene think Jesus was when she first saw him at the tomb?",
       "answer": "The gardener",
       "accept": [
        ["gardener"]
       ],
       "ref": "John 20:14-15",
       "choices": ["A soldier", "A priest", "A shepherd"],
       "by": "claude",
       "groups": ["p0309-1390"]
      },
      {
       "id": "BT1391",
       "dok": 2,
       "q": "What did a woman pour on Jesus at Bethany?",
       "answer": "Perfume",
       "accept": [
        ["perfume"],
        ["ointment"],
        ["nard"],
        ["spikenard"],
        ["oil"],
        ["expensive", "perfume"],
        ["perfume", "oil"],
        ["fragrant", "oil"]
       ],
       "ref": "Mark 14:3",
       "choices": ["Wine", "Water", "Milk"],
       "by": "claude"
      },
      {
       "id": "BT1392",
       "dok": 2,
       "q": "What did the risen Jesus eat to show he was not a ghost?",
       "answer": "Fish",
       "accept": [
        ["fish"],
        ["broiled", "fish"],
        ["fish", "honeycomb"]
       ],
       "ref": "Luke 24:41-43",
       "choices": ["Lamb", "Figs", "Grapes"],
       "by": "claude"
      },
      {
       "id": "BT1393",
       "dok": 2,
       "q": "From what mountain did the disciples return after Jesus was taken up?",
       "answer": "The Mount of Olives",
       "accept": [
        ["olives"],
        ["olivet"]
       ],
       "ref": "Acts 1:9-12",
       "choices": ["Mount Sinai", "Mount Carmel", "Mount Hermon"],
       "by": "claude"
      },
      {
       "id": "BT1394",
       "dok": 2,
       "q": "What did the chief priests ask Pilate to post at Jesus' tomb?",
       "answer": "A guard",
       "accept": [
        ["guard"],
        ["guards"],
        ["soldiers"],
        ["soldier"]
       ],
       "ref": "Matthew 27:62-66",
       "choices": ["A priest", "A sign", "A wooden cross"],
       "by": "claude"
      },
      {
       "id": "BT1395",
       "dok": 2,
       "q": "Who told Pilate about a troubling dream?",
       "answer": "His wife",
       "accept": [
        ["his", "wife"],
        ["wife"],
        ["pilates", "wife"]
       ],
       "ref": "Matthew 27:19",
       "choices": ["His servant", "King Herod", "A centurion"],
       "by": "claude"
      },
      {
       "id": "BT1396",
       "dok": 2,
       "q": "How many times did the risen Jesus ask Peter, 'Do you love me?'",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"],
        ["three", "times"]
       ],
       "ref": "John 21:15-17",
       "choices": ["One", "Two", "Seven"],
       "by": "claude"
      },
      {
       "id": "BT1397",
       "dok": 3,
       "q": "Which servant had his ear cut off when Jesus was arrested?",
       "answer": "Malchus",
       "accept": [
        ["malchus"]
       ],
       "ref": "John 18:10",
       "choices": ["Barabbas", "Rufus", "Justus"],
       "by": "claude"
      },
      {
       "id": "BT1398",
       "dok": 3,
       "q": "Who was the father-in-law of Caiaphas?",
       "answer": "Annas",
       "accept": [
        ["annas"]
       ],
       "ref": "John 18:13",
       "choices": ["Ananias", "Alphaeus", "Gamaliel"],
       "by": "claude"
      },
      {
       "id": "BT1399",
       "dok": 3,
       "q": "What were the names of Simon of Cyrene's two sons?",
       "answer": "Alexander and Rufus",
       "accept": [
        ["alexander", "rufus"]
       ],
       "ref": "Mark 15:21",
       "choices": ["James and John", "Joses and Jude", "Silas and Titus"],
       "by": "claude",
       "groups": ["cyrene"]
      },
      {
       "id": "BT1400",
       "dok": 3,
       "q": "According to Mark, whose house was Jesus in when a woman anointed him at Bethany?",
       "answer": "Simon the leper",
       "accept": [
        ["simon", "leper"],
        ["simon"]
       ],
       "ref": "Mark 14:3",
       "choices": ["Nicodemus the Pharisee", "Zacchaeus the tax collector", "Levi the tax collector"],
       "by": "claude"
      },
      {
       "id": "BT1401",
       "dok": 3,
       "q": "About how many denarii was the perfume poured on Jesus worth?",
       "answer": "300",
       "accept": [
        ["300"],
        ["three", "hundred"]
       ],
       "ref": "Mark 14:5",
       "choices": ["30", "100", "500"],
       "by": "claude"
      },
      {
       "id": "BT1402",
       "dok": 3,
       "q": "What was the Hebrew or Aramaic name for the Stone Pavement where Pilate judged Jesus?",
       "answer": "Gabbatha",
       "accept": [
        ["gabbatha"]
       ],
       "ref": "John 19:13",
       "choices": ["Golgotha", "Gethsemane", "Bethesda"],
       "by": "claude"
      },
      {
       "id": "BT1403",
       "dok": 3,
       "q": "Which of the two followers on the Emmaus road is named?",
       "answer": "Cleopas",
       "accept": [
        ["cleopas"]
       ],
       "ref": "Luke 24:18",
       "choices": ["Rufus", "Matthias", "Silas"],
       "by": "claude",
       "groups": ["emmaus"]
      },
      {
       "id": "BT1404",
       "dok": 3,
       "q": "What valley did Jesus cross to reach the garden where he was arrested?",
       "answer": "Kidron",
       "accept": [
        ["kidron"],
        ["cedron"],
        ["kidron", "valley"]
       ],
       "ref": "John 18:1",
       "choices": ["Hinnom", "Jabbok", "Elah"],
       "by": "claude"
      },
      {
       "id": "BT1405",
       "dok": 3,
       "q": "About how many Roman pounds of spices did Nicodemus bring for Jesus' burial?",
       "answer": "100",
       "accept": [
        ["100"],
        ["hundred"],
        ["one", "hundred"]
       ],
       "ref": "John 19:39",
       "choices": ["10", "30", "300"],
       "by": "claude",
       "note": "Some translations convert this to 75 pounds.",
       "groups": ["p0633-1405"]
      },
      {
       "id": "BT1406",
       "dok": 3,
       "q": "'Eloi, Eloi, lama sabachthani' quotes the first line of which psalm?",
       "answer": "Psalm 22",
       "accept": [
        ["psalm", "22"],
        ["22"],
        ["twenty", "two"],
        ["22nd"]
       ],
       "ref": "Mark 15:34; Psalm 22:1",
       "choices": ["Psalm 23", "Psalm 51", "Psalm 110"],
       "by": "claude",
       "groups": ["p1277-1406"]
      },
      {
       "id": "BT1407",
       "dok": 3,
       "q": "How many fish were in the net when the risen Jesus met the disciples by the sea?",
       "answer": "153",
       "accept": [
        ["153"],
        ["hundred", "fifty", "three"],
        ["one", "hundred", "fifty", "three"]
       ],
       "ref": "John 21:11",
       "choices": ["100", "120", "300"],
       "by": "claude"
      },
      {
       "id": "BT1408",
       "dok": 3,
       "q": "How many disciples went fishing together in John 21?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"]
       ],
       "ref": "John 21:2-3",
       "choices": ["Three", "Five", "Eleven"],
       "by": "claude"
      },
      {
       "id": "BT1409",
       "dok": 3,
       "q": "Which ruler sent Jesus back to Pilate dressed in a fine robe?",
       "answer": "Herod",
       "accept": [
        ["herod"],
        ["herod", "antipas"],
        ["king", "herod"]
       ],
       "ref": "Luke 23:8-11",
       "choices": ["Caiaphas", "Felix", "Agrippa"],
       "by": "claude"
      },
      {
       "id": "BT1410",
       "dok": 3,
       "q": "Which prophet spoke of a king coming humbly on a donkey?",
       "answer": "Zechariah",
       "accept": [
        ["zechariah"]
       ],
       "ref": "Zechariah 9:9; Matthew 21:4-5",
       "choices": ["Malachi", "Joel", "Micah"],
       "by": "claude",
       "groups": ["p0285-1410"]
      },
      {
       "id": "BT1411",
       "dok": 3,
       "q": "Which Gospel is the only one to describe tombs opening when Jesus died?",
       "answer": "Matthew",
       "accept": [
        ["matthew"]
       ],
       "ref": "Matthew 27:51-53",
       "choices": ["Mark", "Luke", "John"],
       "by": "claude"
      },
      {
       "id": "BT1412",
       "dok": 3,
       "q": "Which Gospel is the only one that records, 'Today you will be with me in paradise'?",
       "answer": "Luke",
       "accept": [
        ["luke"]
       ],
       "ref": "Luke 23:43",
       "choices": ["Matthew", "Mark", "John"],
       "by": "claude"
      },
      {
       "id": "BT1413",
       "dok": 3,
       "q": "Which Gospel is the only one to describe Jesus washing the disciples' feet?",
       "answer": "John",
       "accept": [
        ["john"]
       ],
       "ref": "John 13:3-5",
       "choices": ["Matthew", "Mark", "Luke"],
       "by": "claude",
       "groups": ["p1381-1413"]
      },
      {
       "id": "BT1414",
       "dok": 3,
       "q": "According to Mark, at what hour was Jesus crucified?",
       "answer": "The third hour",
       "accept": [
        ["third", "hour"],
        ["third"],
        ["3"],
        ["9"],
        ["nine"],
        ["nine", "morning"],
        ["9", "am"],
        ["3rd"]
       ],
       "ref": "Mark 15:25",
       "choices": ["The first hour", "The sixth hour", "The ninth hour"],
       "by": "claude",
       "note": "Some translations say nine in the morning."
      }
     ]
    },
    {
     "id": "nt-acts",
     "title": "The early church in Acts",
     "subject": "nt",
     "cards": [
      {
       "id": "BT0317",
       "dok": 1,
       "q": "What event brought the Holy Spirit upon believers in Acts 2?",
       "answer": "Pentecost",
       "accept": [
        ["pentecost"]
       ],
       "ref": "Acts 2:1-4",
       "choices": ["Passover", "The Transfiguration", "The Ascension"],
       "groups": ["pentecost", "p0317-1415"]
      },
      {
       "id": "BT0321",
       "dok": 1,
       "q": "Who preached to the crowd at Pentecost?",
       "answer": "Peter",
       "accept": [
        ["peter"],
        ["simon"],
        ["cephas"]
       ],
       "ref": "Acts 2:14",
       "choices": ["Paul", "Stephen", "James"],
       "groups": ["pentecost"]
      },
      {
       "id": "BT0325",
       "dok": 1,
       "q": "Who was the first Christian martyr described in Acts?",
       "answer": "Stephen",
       "accept": [
        ["stephen"],
        ["steven"]
       ],
       "ref": "Acts 7:54-60",
       "choices": ["James", "Paul", "Barnabas"],
       "groups": ["p0325-1418"]
      },
      {
       "id": "BT0329",
       "dok": 1,
       "q": "What was Paul's name before he was commonly called Paul?",
       "answer": "Saul",
       "accept": [
        ["saul"]
       ],
       "ref": "Acts 13:9",
       "choices": ["Simon", "Silas", "Barnabas"],
       "groups": ["saul-paul"],
       "note": "Acts 13:9 says Saul was also called Paul. It does not describe a change of name."
      },
      {
       "id": "BT0333",
       "dok": 1,
       "q": "On what road did Saul encounter the risen Jesus?",
       "answer": "Road to Damascus",
       "accept": [
        ["damascus"]
       ],
       "ref": "Acts 9:3-6",
       "choices": ["Road to Emmaus", "Road to Jericho", "Road to Bethlehem"],
       "groups": ["saul-paul"]
      },
      {
       "id": "BT0337",
       "dok": 1,
       "q": "Who was Paul's missionary companion on his first journey?",
       "answer": "Barnabas",
       "accept": [
        ["barnabas"]
       ],
       "ref": "Acts 13:2-4",
       "choices": ["Silas", "Timothy", "Luke"]
      },
      {
       "id": "BT0341",
       "dok": 1,
       "q": "Who was the physician and companion associated with a Gospel and Acts?",
       "answer": "Luke",
       "accept": [
        ["luke"]
       ],
       "ref": "Colossians 4:14; Luke 1:1-4; Acts 1:1",
       "choices": ["Mark", "Titus", "Timothy"],
       "note": "Colossians calls Luke a physician. Linking him to the Gospel and Acts comes from early church tradition."
      },
      {
       "id": "BT0349",
       "dok": 1,
       "q": "Which New Testament book describes the early church after Jesus' ascension?",
       "answer": "Acts",
       "accept": [
        ["acts"]
       ],
       "ref": "Acts 1:1-9",
       "choices": ["Romans", "Hebrews", "Revelation"]
      },
      {
       "id": "BT0649",
       "dok": 2,
       "q": "Who was the Roman centurion in Caesarea who received Peter?",
       "answer": "Cornelius",
       "accept": [
        ["cornelius"]
       ],
       "ref": "Acts 10:1-6",
       "choices": ["Julius", "Felix", "Sergius Paulus"]
      },
      {
       "id": "BT0653",
       "dok": 2,
       "q": "Who was the first named European convert in Paul's Philippi account?",
       "answer": "Lydia",
       "accept": [
        ["lydia"]
       ],
       "ref": "Acts 16:14-15",
       "choices": ["Priscilla", "Dorcas", "Phoebe"],
       "note": "Lydia came from Thyatira in Asia Minor. She believed in Philippi, which is in Europe."
      },
      {
       "id": "BT0657",
       "dok": 2,
       "q": "What trade did Lydia practice?",
       "answer": "Seller of purple goods",
       "accept": [
        ["purple"]
       ],
       "ref": "Acts 16:14",
       "choices": ["Tentmaker", "Fisher", "Tax collector"],
       "note": "Translations say purple cloth, purple goods, or simply purple."
      },
      {
       "id": "BT0661",
       "dok": 2,
       "q": "Who was the eloquent Alexandrian teacher instructed by Priscilla and Aquila?",
       "answer": "Apollos",
       "accept": [
        ["apollos"]
       ],
       "ref": "Acts 18:24-26",
       "choices": ["Timothy", "Silas", "Barnabas"],
       "groups": ["apollos"]
      },
      {
       "id": "BT0665",
       "dok": 2,
       "q": "Who was Paul's young coworker with a Greek father and Jewish mother?",
       "answer": "Timothy",
       "accept": [
        ["timothy"]
       ],
       "ref": "Acts 16:1",
       "choices": ["Titus", "Silas", "John Mark"]
      },
      {
       "id": "BT0677",
       "dok": 2,
       "q": "Which couple explained God's way more accurately to Apollos?",
       "answer": "Priscilla and Aquila",
       "accept": [
        ["priscilla", "aquila"],
        ["prisca", "aquila"]
       ],
       "ref": "Acts 18:26",
       "choices": ["Ananias and Sapphira", "Zechariah and Elizabeth", "Andronicus and Junia"],
       "groups": ["apollos"]
      },
      {
       "id": "BT0681",
       "dok": 2,
       "q": "Who fell from a window during Paul's lengthy speech?",
       "answer": "Eutychus",
       "accept": [
        ["eutychus"]
       ],
       "ref": "Acts 20:9-10",
       "choices": ["Tychicus", "Trophimus", "Epaphroditus"]
      },
      {
       "id": "BT0685",
       "dok": 2,
       "q": "On what island was Paul shipwrecked?",
       "answer": "Malta",
       "accept": [
        ["malta"],
        ["melita"]
       ],
       "ref": "Acts 28:1",
       "choices": ["Crete", "Cyprus", "Patmos"],
       "note": "The King James Version calls the island Melita."
      },
      {
       "id": "BT1415",
       "dok": 1,
       "q": "What seemed to rest on each believer at Pentecost?",
       "answer": "Tongues of fire",
       "accept": [
        ["tongues", "fire"],
        ["fire"],
        ["tongues"],
        ["flames"],
        ["flame", "fire"]
       ],
       "ref": "Acts 2:3",
       "choices": ["Doves", "Crowns of light", "Pillars of cloud"],
       "by": "claude",
       "groups": ["p0317-1415"]
      },
      {
       "id": "BT1416",
       "dok": 1,
       "q": "What happened to Saul when he saw the light on the road?",
       "answer": "He went blind",
       "accept": [
        ["he", "went", "blind"],
        ["blind"],
        ["blinded"],
        ["lost", "sight"],
        ["couldnt", "see"],
        ["could", "not", "see"]
       ],
       "ref": "Acts 9:3-9",
       "choices": ["He lost his hearing", "He fell asleep", "He lost his voice"],
       "by": "claude"
      },
      {
       "id": "BT1417",
       "dok": 1,
       "q": "Who led Peter out of prison while the guards slept?",
       "answer": "An angel",
       "accept": [
        ["angel"],
        ["angel", "lord"]
       ],
       "ref": "Acts 12:6-10",
       "choices": ["Paul", "A soldier", "Barnabas"],
       "by": "claude"
      },
      {
       "id": "BT1418",
       "dok": 1,
       "q": "How was Stephen killed?",
       "answer": "He was stoned",
       "accept": [
        ["he", "stoned"],
        ["stoned"],
        ["stoning"],
        ["stones"]
       ],
       "ref": "Acts 7:58-59",
       "choices": ["He was crucified", "He was drowned", "He was burned"],
       "by": "claude",
       "groups": ["p0325-1418"]
      },
      {
       "id": "BT1419",
       "dok": 1,
       "q": "What did the jailer in Philippi ask Paul and Silas he must do to be?",
       "answer": "Saved",
       "accept": [
        ["saved"]
       ],
       "ref": "Acts 16:30",
       "choices": ["Free", "Righteous", "Healed"],
       "by": "claude"
      },
      {
       "id": "BT1420",
       "dok": 1,
       "q": "What trade did Paul work at?",
       "answer": "Tent making",
       "accept": [
        ["tent", "making"],
        ["tentmaker"],
        ["tents"],
        ["tentmaking"],
        ["making", "tents"],
        ["tent", "maker"]
       ],
       "ref": "Acts 18:3",
       "choices": ["Fishing", "Carpentry", "Pottery"],
       "by": "claude"
      },
      {
       "id": "BT1421",
       "dok": 1,
       "q": "Which married couple lied to Peter about money and died?",
       "answer": "Ananias and Sapphira",
       "accept": [
        ["ananias", "sapphira"]
       ],
       "ref": "Acts 5:1-10",
       "choices": ["Priscilla and Aquila", "Zechariah and Elizabeth", "Felix and Drusilla"],
       "by": "claude"
      },
      {
       "id": "BT1422",
       "dok": 1,
       "q": "What shook open the prison doors for Paul and Silas?",
       "answer": "An earthquake",
       "accept": [
        ["earthquake"]
       ],
       "ref": "Acts 16:26",
       "choices": ["A flood", "A storm", "An army"],
       "by": "claude"
      },
      {
       "id": "BT1423",
       "dok": 1,
       "q": "What were Paul and Silas doing in prison at midnight?",
       "answer": "Praying and singing",
       "accept": [
        ["praying", "singing"],
        ["singing"],
        ["praying"],
        ["singing", "hymns"],
        ["praying", "singing", "hymns"],
        ["singing", "praying"]
       ],
       "ref": "Acts 16:25",
       "choices": ["Sleeping", "Digging a tunnel", "Writing letters"],
       "by": "claude"
      },
      {
       "id": "BT1424",
       "dok": 1,
       "q": "What hid Jesus from the disciples' sight as he was taken up?",
       "answer": "A cloud",
       "accept": [
        ["cloud"],
        ["clouds"]
       ],
       "ref": "Acts 1:9",
       "choices": ["A bright light", "A mountain", "A pillar of fire"],
       "by": "claude"
      },
      {
       "id": "BT1425",
       "dok": 1,
       "q": "How did Saul's friends help him escape from Damascus?",
       "answer": "They lowered him in a basket",
       "accept": [
        ["they", "lowered", "him", "in", "basket"],
        ["basket"],
        ["lowered", "basket"],
        ["basket", "over", "wall"],
        ["basket", "wall"]
       ],
       "ref": "Acts 9:25",
       "choices": ["They hid him in a cart", "They dressed him as a soldier", "They bribed the guards"],
       "by": "claude"
      },
      {
       "id": "BT1426",
       "dok": 2,
       "q": "In what city were the disciples first called Christians?",
       "answer": "Antioch",
       "accept": [
        ["antioch"]
       ],
       "ref": "Acts 11:26",
       "choices": ["Jerusalem", "Rome", "Corinth"],
       "by": "claude"
      },
      {
       "id": "BT1427",
       "dok": 2,
       "q": "Who was chosen to take the place of Judas?",
       "answer": "Matthias",
       "accept": [
        ["matthias"]
       ],
       "ref": "Acts 1:26",
       "choices": ["Barnabas", "Silas", "Justus"],
       "by": "claude"
      },
      {
       "id": "BT1428",
       "dok": 2,
       "q": "Which disciple in Damascus prayed for Saul to see again?",
       "answer": "Ananias",
       "accept": [
        ["ananias"]
       ],
       "ref": "Acts 9:10-18",
       "choices": ["Gamaliel", "Barnabas", "Cornelius"],
       "by": "claude"
      },
      {
       "id": "BT1429",
       "dok": 2,
       "q": "Which woman in Joppa did Peter raise from the dead?",
       "answer": "Tabitha",
       "accept": [
        ["tabitha"],
        ["dorcas"],
        ["tabitha", "dorcas"]
       ],
       "ref": "Acts 9:36-41",
       "choices": ["Rhoda", "Lydia", "Eunice"],
       "by": "claude"
      },
      {
       "id": "BT1430",
       "dok": 2,
       "q": "What did Peter see coming down from heaven, full of animals?",
       "answer": "A large sheet",
       "accept": [
        ["large", "sheet"],
        ["sheet"],
        ["great", "sheet"]
       ],
       "ref": "Acts 10:11-12",
       "choices": ["A wooden ark", "A fishing net", "A golden altar"],
       "by": "claude"
      },
      {
       "id": "BT1431",
       "dok": 2,
       "q": "Who traveled with Paul after he and Barnabas parted ways?",
       "answer": "Silas",
       "accept": [
        ["silas"]
       ],
       "ref": "Acts 15:39-40",
       "choices": ["Apollos", "Stephen", "Cornelius"],
       "by": "claude"
      },
      {
       "id": "BT1432",
       "dok": 2,
       "q": "Which official did Philip baptize beside a desert road?",
       "answer": "The Ethiopian eunuch",
       "accept": [
        ["ethiopian", "eunuch"],
        ["eunuch"],
        ["ethiopian"]
       ],
       "ref": "Acts 8:26-38",
       "choices": ["A Roman centurion", "A Greek sailor", "A Persian prince"],
       "by": "claude"
      },
      {
       "id": "BT1433",
       "dok": 2,
       "q": "What did the lame man at the temple gate ask Peter and John for?",
       "answer": "Money",
       "accept": [
        ["money"],
        ["alms"],
        ["gifts", "needy"],
        ["silver"],
        ["coins"]
       ],
       "ref": "Acts 3:2-6",
       "choices": ["Bread", "Water", "Healing"],
       "by": "claude"
      },
      {
       "id": "BT1434",
       "dok": 2,
       "q": "What bit Paul on the island of Malta?",
       "answer": "A viper",
       "accept": [
        ["viper"],
        ["snake"],
        ["serpent"]
       ],
       "ref": "Acts 28:3",
       "choices": ["A scorpion", "A dog", "A spider"],
       "by": "claude"
      },
      {
       "id": "BT1435",
       "dok": 2,
       "q": "For how many days was Saul unable to see?",
       "answer": "Three",
       "accept": [
        ["three"],
        ["3"],
        ["three", "days"]
       ],
       "ref": "Acts 9:9",
       "choices": ["One", "Seven", "Forty"],
       "by": "claude"
      },
      {
       "id": "BT1436",
       "dok": 2,
       "q": "About how many people were baptized on the day of Pentecost?",
       "answer": "3,000",
       "accept": [
        ["3", "000"],
        ["3000"],
        ["three", "thousand"]
       ],
       "ref": "Acts 2:41",
       "choices": ["120", "500", "10,000"],
       "by": "claude"
      },
      {
       "id": "BT1437",
       "dok": 3,
       "q": "Which servant girl left Peter standing at the gate?",
       "answer": "Rhoda",
       "accept": [
        ["rhoda"]
       ],
       "ref": "Acts 12:13-14",
       "choices": ["Damaris", "Tabitha", "Phoebe"],
       "by": "claude"
      },
      {
       "id": "BT1438",
       "dok": 3,
       "q": "Which false prophet did Paul strike blind on Cyprus?",
       "answer": "Elymas",
       "accept": [
        ["elymas"],
        ["bar", "jesus"],
        ["barjesus"]
       ],
       "ref": "Acts 13:6-11",
       "choices": ["Simon", "Demetrius", "Theudas"],
       "by": "claude",
       "groups": ["cyprus"]
      },
      {
       "id": "BT1439",
       "dok": 3,
       "q": "Which Roman governor on Cyprus believed Paul's message?",
       "answer": "Sergius Paulus",
       "accept": [
        ["sergius", "paulus"],
        ["sergius"]
       ],
       "ref": "Acts 13:7-12",
       "choices": ["Claudius Lysias", "Porcius Festus", "Gallio"],
       "by": "claude",
       "groups": ["cyprus"]
      },
      {
       "id": "BT1440",
       "dok": 3,
       "q": "In Lystra, which Greek god did the crowd think Paul was?",
       "answer": "Hermes",
       "accept": [
        ["hermes"],
        ["mercury"]
       ],
       "ref": "Acts 14:11-12",
       "choices": ["Zeus", "Apollo", "Ares"],
       "by": "claude",
       "groups": ["lystra"],
       "note": "The King James Version uses the Roman name, Mercury."
      },
      {
       "id": "BT1441",
       "dok": 3,
       "q": "In Lystra, which Greek god did the crowd think Barnabas was?",
       "answer": "Zeus",
       "accept": [
        ["zeus"],
        ["jupiter"]
       ],
       "ref": "Acts 14:11-12",
       "choices": ["Hermes", "Apollo", "Poseidon"],
       "by": "claude",
       "groups": ["lystra"],
       "note": "The King James Version uses the Roman name, Jupiter."
      },
      {
       "id": "BT1442",
       "dok": 3,
       "q": "Which silversmith stirred up a riot against Paul in Ephesus?",
       "answer": "Demetrius",
       "accept": [
        ["demetrius"]
       ],
       "ref": "Acts 19:24-29",
       "choices": ["Alexander", "Gaius", "Tyrannus"],
       "by": "claude",
       "groups": ["ephesus-riot"]
      },
      {
       "id": "BT1443",
       "dok": 3,
       "q": "Which goddess did the crowd in Ephesus shout for?",
       "answer": "Artemis",
       "accept": [
        ["artemis"],
        ["diana"]
       ],
       "ref": "Acts 19:28",
       "choices": ["Athena", "Aphrodite", "Hera"],
       "by": "claude",
       "groups": ["ephesus-riot"],
       "note": "The King James Version uses the Roman name, Diana."
      },
      {
       "id": "BT1444",
       "dok": 3,
       "q": "Where in Athens did Paul give his speech to the philosophers?",
       "answer": "The Areopagus",
       "accept": [
        ["areopagus"],
        ["mars", "hill"]
       ],
       "ref": "Acts 17:19-22",
       "choices": ["The Parthenon", "Solomon's Porch", "The hall of Tyrannus"],
       "by": "claude",
       "groups": ["athens"]
      },
      {
       "id": "BT1445",
       "dok": 3,
       "q": "What were the words on the altar Paul saw in Athens?",
       "answer": "To an unknown god",
       "accept": [
        ["unknown", "god"],
        ["unknown"]
       ],
       "ref": "Acts 17:23",
       "choices": ["To the god of war", "To the king of Rome", "To the god of the sea"],
       "by": "claude",
       "groups": ["athens"]
      },
      {
       "id": "BT1446",
       "dok": 3,
       "q": "Which Pharisee advised the council to leave the apostles alone?",
       "answer": "Gamaliel",
       "accept": [
        ["gamaliel"]
       ],
       "ref": "Acts 5:34-39",
       "choices": ["Nicodemus", "Caiaphas", "Ananias"],
       "by": "claude"
      },
      {
       "id": "BT1447",
       "dok": 3,
       "q": "Which governor kept Paul in prison for two years?",
       "answer": "Felix",
       "accept": [
        ["felix"]
       ],
       "ref": "Acts 24:24-27",
       "choices": ["Festus", "Gallio", "Pilate"],
       "by": "claude",
       "groups": ["felix-festus"]
      },
      {
       "id": "BT1448",
       "dok": 3,
       "q": "Which governor took over after Felix?",
       "answer": "Festus",
       "accept": [
        ["festus"],
        ["porcius", "festus"]
       ],
       "ref": "Acts 24:27",
       "choices": ["Agrippa", "Pilate", "Gallio"],
       "by": "claude",
       "groups": ["felix-festus"]
      },
      {
       "id": "BT1449",
       "dok": 3,
       "q": "Which king heard Paul's defense and spoke of being persuaded to become a Christian?",
       "answer": "Agrippa",
       "accept": [
        ["agrippa"],
        ["king", "agrippa"],
        ["herod", "agrippa"]
       ],
       "ref": "Acts 26:27-28",
       "choices": ["Aretas", "Archelaus", "Herod Antipas"],
       "by": "claude"
      },
      {
       "id": "BT1450",
       "dok": 3,
       "q": "Which Roman commander sent Paul to Governor Felix?",
       "answer": "Claudius Lysias",
       "accept": [
        ["claudius", "lysias"],
        ["lysias"]
       ],
       "ref": "Acts 23:22-26",
       "choices": ["Sergius Paulus", "Cornelius", "Publius"],
       "by": "claude"
      },
      {
       "id": "BT1451",
       "dok": 3,
       "q": "Which centurion guarded Paul on the voyage to Rome?",
       "answer": "Julius",
       "accept": [
        ["julius"]
       ],
       "ref": "Acts 27:1",
       "choices": ["Cornelius", "Lysias", "Publius"],
       "by": "claude"
      },
      {
       "id": "BT1452",
       "dok": 3,
       "q": "Which leading man of Malta welcomed Paul into his home?",
       "answer": "Publius",
       "accept": [
        ["publius"]
       ],
       "ref": "Acts 28:7",
       "choices": ["Julius", "Crispus", "Jason"],
       "by": "claude"
      },
      {
       "id": "BT1453",
       "dok": 3,
       "q": "Who tried to buy the power of the Holy Spirit with money?",
       "answer": "Simon",
       "accept": [
        ["simon"],
        ["simon", "magus"],
        ["simon", "sorcerer"],
        ["simon", "magician"]
       ],
       "ref": "Acts 8:18-19",
       "choices": ["Elymas", "Demetrius", "Sceva"],
       "by": "claude"
      },
      {
       "id": "BT1454",
       "dok": 3,
       "q": "Whose seven sons tried to cast out demons in Jesus' name?",
       "answer": "Sceva",
       "accept": [
        ["sceva"],
        ["scevas"]
       ],
       "ref": "Acts 19:13-16",
       "choices": ["Tyrannus", "Crispus", "Agabus"],
       "by": "claude"
      },
      {
       "id": "BT1455",
       "dok": 3,
       "q": "Which prophet tied himself up with Paul's belt?",
       "answer": "Agabus",
       "accept": [
        ["agabus"]
       ],
       "ref": "Acts 21:10-11",
       "choices": ["Silas", "Philip", "Barsabbas"],
       "by": "claude"
      }
     ]
    },
    {
     "id": "nt-letters",
     "title": "Letters and Revelation",
     "subject": "nt",
     "cards": [
      {
       "id": "BT0345",
       "dok": 1,
       "q": "Which apostle wrote letters to the Corinthians?",
       "answer": "Paul",
       "accept": [
        ["paul"]
       ],
       "ref": "1 Corinthians 1:1",
       "choices": ["Peter", "John", "James"]
      },
      {
       "id": "BT0353",
       "dok": 1,
       "q": "Which book is last in the New Testament?",
       "answer": "Revelation",
       "accept": [
        ["revelation"],
        ["revelations"],
        ["apocalypse"]
       ],
       "ref": "Revelation 22:18-21",
       "choices": ["Jude", "Acts", "Hebrews"]
      },
      {
       "id": "BT0669",
       "dok": 2,
       "q": "Who was Timothy's mother?",
       "answer": "Eunice",
       "accept": [
        ["eunice"]
       ],
       "ref": "2 Timothy 1:5",
       "choices": ["Lois", "Lydia", "Priscilla"]
      },
      {
       "id": "BT0673",
       "dok": 2,
       "q": "Who was Timothy's grandmother?",
       "answer": "Lois",
       "accept": [
        ["lois"]
       ],
       "ref": "2 Timothy 1:5",
       "choices": ["Eunice", "Phoebe", "Dorcas"]
      },
      {
       "id": "BT0689",
       "dok": 2,
       "q": "Which letter contains the 'fruit of the Spirit' list?",
       "answer": "Galatians",
       "accept": [
        ["galatians"]
       ],
       "ref": "Galatians 5:22-23",
       "choices": ["Ephesians", "Romans", "Philippians"]
      },
      {
       "id": "BT0693",
       "dok": 2,
       "q": "Which letter contains the 'armor of God' passage?",
       "answer": "Ephesians",
       "accept": [
        ["ephesians"]
       ],
       "ref": "Ephesians 6:10-17",
       "choices": ["Galatians", "Colossians", "Romans"]
      },
      {
       "id": "BT0697",
       "dok": 2,
       "q": "Which letter contains the 'love is patient' passage?",
       "answer": "1 Corinthians",
       "accept": [
        ["1", "corinthians"],
        ["first", "corinthians"],
        ["i", "corinthians"],
        ["1st", "corinthians"],
        ["one", "corinthians"]
       ],
       "ref": "1 Corinthians 13:4",
       "choices": ["2 Corinthians", "Romans", "1 John"],
       "note": "The King James Version reads \"Charity suffereth long.\""
      },
      {
       "id": "BT0701",
       "dok": 2,
       "q": "Which letter discusses faith without works being dead?",
       "answer": "James",
       "accept": [
        ["james"]
       ],
       "ref": "James 2:17",
       "choices": ["Romans", "Galatians", "Hebrews"],
       "groups": ["p0701-1472"]
      },
      {
       "id": "BT0705",
       "dok": 2,
       "q": "Which letter describes Jesus as the great high priest?",
       "answer": "Hebrews",
       "accept": [
        ["hebrews"]
       ],
       "ref": "Hebrews 4:14",
       "choices": ["Romans", "James", "1 Peter"]
      },
      {
       "id": "BT0709",
       "dok": 2,
       "q": "Which book addresses seven churches in Asia Minor?",
       "answer": "Revelation",
       "accept": [
        ["revelation"],
        ["revelations"],
        ["apocalypse"]
       ],
       "ref": "Revelation 1:11",
       "choices": ["Acts", "Hebrews", "Jude"],
       "groups": ["rev-a", "rev-b", "p0709-1464"]
      },
      {
       "id": "BT0713",
       "dok": 2,
       "q": "Which church in Revelation was called lukewarm?",
       "answer": "Laodicea",
       "accept": [
        ["laodicea"]
       ],
       "ref": "Revelation 3:14-16",
       "choices": ["Ephesus", "Smyrna", "Philadelphia"],
       "groups": ["rev-a"]
      },
      {
       "id": "BT0717",
       "dok": 2,
       "q": "Which church in Revelation had abandoned its first love?",
       "answer": "Ephesus",
       "accept": [
        ["ephesus"]
       ],
       "ref": "Revelation 2:1-4",
       "choices": ["Laodicea", "Sardis", "Pergamum"],
       "groups": ["rev-b"]
      },
      {
       "id": "BT0721",
       "dok": 2,
       "q": "Who received the vision recorded in Revelation?",
       "answer": "John",
       "accept": [
        ["john"]
       ],
       "ref": "Revelation 1:1,9",
       "choices": ["Peter", "Paul", "Daniel"],
       "note": "The book names its writer only as John. Tradition identifies him as the apostle.",
       "groups": ["p0721-1474"]
      },
      {
       "id": "BT1456",
       "dok": 1,
       "q": "Of faith, hope and love, which does Paul say is the greatest?",
       "answer": "Love",
       "accept": [
        ["love"],
        ["charity"]
       ],
       "ref": "1 Corinthians 13:13",
       "choices": ["Faith", "Hope", "They are equal"],
       "by": "claude"
      },
      {
       "id": "BT1457",
       "dok": 1,
       "q": "What does Paul say is a root of all kinds of evil?",
       "answer": "The love of money",
       "accept": [
        ["love", "money"],
        ["money"],
        ["loving", "money"]
       ],
       "ref": "1 Timothy 6:10",
       "choices": ["The love of power", "The fear of death", "The pride of life"],
       "by": "claude"
      },
      {
       "id": "BT1458",
       "dok": 1,
       "q": "In the armor of God, what piece stands for faith?",
       "answer": "The shield",
       "accept": [
        ["shield"]
       ],
       "ref": "Ephesians 6:16",
       "choices": ["The helmet", "The sword", "The belt"],
       "by": "claude",
       "groups": ["armor"]
      },
      {
       "id": "BT1459",
       "dok": 1,
       "q": "In the armor of God, what piece is the word of God?",
       "answer": "The sword",
       "accept": [
        ["sword"],
        ["sword", "spirit"]
       ],
       "ref": "Ephesians 6:17",
       "choices": ["The shield", "The helmet", "The breastplate"],
       "by": "claude",
       "groups": ["armor"]
      },
      {
       "id": "BT1460",
       "dok": 1,
       "q": "Which fruit of the Spirit does Paul list first?",
       "answer": "Love",
       "accept": [
        ["love"]
       ],
       "ref": "Galatians 5:22",
       "choices": ["Joy", "Peace", "Patience"],
       "by": "claude"
      },
      {
       "id": "BT1461",
       "dok": 1,
       "q": "Which apostle wrote the letter to the Romans?",
       "answer": "Paul",
       "accept": [
        ["paul"]
       ],
       "ref": "Romans 1:1",
       "choices": ["Peter", "John", "James"],
       "by": "claude"
      },
      {
       "id": "BT1462",
       "dok": 1,
       "q": "What does Paul say are the wages of sin?",
       "answer": "Death",
       "accept": [
        ["death"]
       ],
       "ref": "Romans 6:23",
       "choices": ["Sorrow", "Poverty", "Sickness"],
       "by": "claude"
      },
      {
       "id": "BT1463",
       "dok": 1,
       "q": "Paul says we are saved by grace through what?",
       "answer": "Faith",
       "accept": [
        ["faith"]
       ],
       "ref": "Ephesians 2:8",
       "choices": ["Works", "Wisdom", "Suffering"],
       "by": "claude"
      },
      {
       "id": "BT1464",
       "dok": 1,
       "q": "To how many churches does John write in Revelation?",
       "answer": "Seven",
       "accept": [
        ["seven"],
        ["7"]
       ],
       "ref": "Revelation 1:4",
       "choices": ["Three", "Ten", "Twelve"],
       "by": "claude",
       "groups": ["p0709-1464"]
      },
      {
       "id": "BT1465",
       "dok": 1,
       "q": "Finish this verse from 1 John 4:8: 'God is' what?",
       "answer": "Love",
       "accept": [
        ["love"]
       ],
       "ref": "1 John 4:8",
       "choices": ["Truth", "Power", "Glory"],
       "by": "claude"
      },
      {
       "id": "BT1466",
       "dok": 1,
       "q": "What is the street of the New Jerusalem made of?",
       "answer": "Gold",
       "accept": [
        ["gold"],
        ["pure", "gold"]
       ],
       "ref": "Revelation 21:21",
       "choices": ["Silver", "Jasper", "Pearl"],
       "by": "claude"
      },
      {
       "id": "BT1467",
       "dok": 1,
       "q": "What creature stands for Satan in Revelation 12?",
       "answer": "A dragon",
       "accept": [
        ["dragon"],
        ["red", "dragon"],
        ["serpent"],
        ["snake"]
       ],
       "ref": "Revelation 12:9",
       "choices": ["A lion", "A leopard", "A scorpion"],
       "by": "claude"
      },
      {
       "id": "BT1468",
       "dok": 1,
       "q": "Paul told the Philippians he could do all things through whom?",
       "answer": "Christ",
       "accept": [
        ["christ"],
        ["jesus"],
        ["jesus", "christ"],
        ["christ", "strengthens", "me"],
        ["him", "strengthens", "me"],
        ["god"]
       ],
       "ref": "Philippians 4:13",
       "choices": ["Timothy", "The church", "The angels"],
       "by": "claude",
       "note": "Some translations say 'him who strengthens me.'"
      },
      {
       "id": "BT1469",
       "dok": 1,
       "q": "What small part of the body does James compare to a fire?",
       "answer": "The tongue",
       "accept": [
        ["tongue"]
       ],
       "ref": "James 3:5-6",
       "choices": ["The eye", "The hand", "The ear"],
       "by": "claude"
      },
      {
       "id": "BT1470",
       "dok": 1,
       "q": "What animal does Peter compare the devil to?",
       "answer": "A roaring lion",
       "accept": [
        ["roaring", "lion"],
        ["lion"]
       ],
       "ref": "1 Peter 5:8",
       "choices": ["A hungry wolf", "A coiled snake", "An angry bear"],
       "by": "claude"
      },
      {
       "id": "BT1471",
       "dok": 1,
       "q": "Finish this phrase from Revelation: 'I am the Alpha and the' what?",
       "answer": "Omega",
       "accept": [
        ["omega"]
       ],
       "ref": "Revelation 22:13",
       "choices": ["Amen", "Lamb", "Word"],
       "by": "claude"
      },
      {
       "id": "BT1472",
       "dok": 1,
       "q": "What does James say faith is without works?",
       "answer": "Dead",
       "accept": [
        ["dead"],
        ["death"],
        ["useless"],
        ["barren"]
       ],
       "ref": "James 2:26",
       "choices": ["Weak", "Hidden", "Blind"],
       "by": "claude",
       "groups": ["p0701-1472"]
      },
      {
       "id": "BT1473",
       "dok": 2,
       "q": "Which slave did Paul send back to Philemon?",
       "answer": "Onesimus",
       "accept": [
        ["onesimus"]
       ],
       "ref": "Philemon 1:10-12",
       "choices": ["Epaphras", "Tychicus", "Archippus"],
       "by": "claude"
      },
      {
       "id": "BT1474",
       "dok": 2,
       "q": "On what island was John when he received his Revelation?",
       "answer": "Patmos",
       "accept": [
        ["patmos"]
       ],
       "ref": "Revelation 1:9",
       "choices": ["Cyprus", "Crete", "Malta"],
       "by": "claude",
       "groups": ["p0721-1474"]
      },
      {
       "id": "BT1475",
       "dok": 2,
       "q": "On what island did Paul leave Titus to lead the churches?",
       "answer": "Crete",
       "accept": [
        ["crete"]
       ],
       "ref": "Titus 1:5",
       "choices": ["Cyprus", "Patmos", "Malta"],
       "by": "claude"
      },
      {
       "id": "BT1476",
       "dok": 2,
       "q": "What is the number of the beast in Revelation 13?",
       "answer": "666",
       "accept": [
        ["666"],
        ["six", "hundred", "sixty", "six"],
        ["six", "hundred", "threescore", "six"]
       ],
       "ref": "Revelation 13:18",
       "choices": ["777", "144", "1,000"],
       "by": "claude",
       "note": "A few early manuscripts have 616."
      },
      {
       "id": "BT1477",
       "dok": 2,
       "q": "How many horses and riders appear when the first four seals are opened?",
       "answer": "Four",
       "accept": [
        ["four"],
        ["4"]
       ],
       "ref": "Revelation 6:1-8",
       "choices": ["Two", "Seven", "Twelve"],
       "by": "claude",
       "groups": ["horsemen"]
      },
      {
       "id": "BT1478",
       "dok": 2,
       "q": "What color was the horse ridden by Death?",
       "answer": "Pale",
       "accept": [
        ["pale"],
        ["pale", "green"],
        ["pale", "horse"],
        ["green"],
        ["ashen"]
       ],
       "ref": "Revelation 6:8",
       "choices": ["White", "Red", "Black"],
       "by": "claude",
       "groups": ["horsemen"]
      },
      {
       "id": "BT1479",
       "dok": 2,
       "q": "Where do the kings of the earth gather for battle in Revelation 16?",
       "answer": "Armageddon",
       "accept": [
        ["armageddon"],
        ["harmagedon"],
        ["har", "magedon"],
        ["har", "megiddo"]
       ],
       "ref": "Revelation 16:14-16",
       "choices": ["Golgotha", "Gehenna", "Babylon"],
       "by": "claude"
      },
      {
       "id": "BT1480",
       "dok": 2,
       "q": "Which chapter of Hebrews is known for its list of people who lived by faith?",
       "answer": "Hebrews 11",
       "accept": [
        ["hebrews", "11"],
        ["11"],
        ["eleven"],
        ["chapter", "11"],
        ["11th"]
       ],
       "ref": "Hebrews 11:1-40",
       "choices": ["Hebrews 1", "Hebrews 4", "Hebrews 13"],
       "by": "claude"
      },
      {
       "id": "BT1481",
       "dok": 3,
       "q": "Which servant of the church at Cenchreae did Paul commend to the Romans?",
       "answer": "Phoebe",
       "accept": [
        ["phoebe"],
        ["phebe"]
       ],
       "ref": "Romans 16:1",
       "choices": ["Priscilla", "Chloe", "Junia"],
       "by": "claude"
      },
      {
       "id": "BT1482",
       "dok": 3,
       "q": "Who wrote down the letter to the Romans for Paul?",
       "answer": "Tertius",
       "accept": [
        ["tertius"]
       ],
       "ref": "Romans 16:22",
       "choices": ["Silvanus", "Timothy", "Epaphroditus"],
       "by": "claude"
      },
      {
       "id": "BT1483",
       "dok": 3,
       "q": "Which two women in Philippi did Paul urge to agree?",
       "answer": "Euodia and Syntyche",
       "accept": [
        ["euodia", "syntyche"],
        ["euodias", "syntyche"]
       ],
       "ref": "Philippians 4:2",
       "choices": ["Lois and Eunice", "Phoebe and Chloe", "Tryphaena and Tryphosa"],
       "by": "claude"
      },
      {
       "id": "BT1484",
       "dok": 3,
       "q": "Who nearly died while bringing Paul a gift from Philippi?",
       "answer": "Epaphroditus",
       "accept": [
        ["epaphroditus"]
       ],
       "ref": "Philippians 2:25-30; 4:18",
       "choices": ["Epaphras", "Onesimus", "Tychicus"],
       "by": "claude"
      },
      {
       "id": "BT1485",
       "dok": 3,
       "q": "Whose household told Paul about quarrels in Corinth?",
       "answer": "Chloe's",
       "accept": [
        ["chloe"]
       ],
       "ref": "1 Corinthians 1:11",
       "choices": ["Stephanas's", "Crispus's", "Phoebe's"],
       "by": "claude"
      },
      {
       "id": "BT1486",
       "dok": 3,
       "q": "Who left Paul because he loved this present world?",
       "answer": "Demas",
       "accept": [
        ["demas"]
       ],
       "ref": "2 Timothy 4:10",
       "choices": ["Crescens", "Luke", "Mark"],
       "by": "claude"
      },
      {
       "id": "BT1487",
       "dok": 3,
       "q": "Which coppersmith did Paul say had done him much harm?",
       "answer": "Alexander",
       "accept": [
        ["alexander"]
       ],
       "ref": "2 Timothy 4:14",
       "choices": ["Demetrius", "Hymenaeus", "Philetus"],
       "by": "claude"
      },
      {
       "id": "BT1488",
       "dok": 3,
       "q": "In what city had Paul left his cloak?",
       "answer": "Troas",
       "accept": [
        ["troas"]
       ],
       "ref": "2 Timothy 4:13",
       "choices": ["Corinth", "Ephesus", "Miletus"],
       "by": "claude"
      },
      {
       "id": "BT1489",
       "dok": 3,
       "q": "Which faithful witness was killed in Pergamum?",
       "answer": "Antipas",
       "accept": [
        ["antipas"]
       ],
       "ref": "Revelation 2:12-13",
       "choices": ["Stephen", "Nicolas", "Gaius"],
       "by": "claude"
      },
      {
       "id": "BT1490",
       "dok": 3,
       "q": "Which church in Revelation seemed alive but was called dead?",
       "answer": "Sardis",
       "accept": [
        ["sardis"]
       ],
       "ref": "Revelation 3:1",
       "choices": ["Smyrna", "Thyatira", "Philadelphia"],
       "by": "claude"
      },
      {
       "id": "BT1491",
       "dok": 3,
       "q": "Which church in Revelation was scolded for tolerating a woman called Jezebel?",
       "answer": "Thyatira",
       "accept": [
        ["thyatira"]
       ],
       "ref": "Revelation 2:18-20",
       "choices": ["Pergamum", "Sardis", "Laodicea"],
       "by": "claude"
      },
      {
       "id": "BT1492",
       "dok": 3,
       "q": "What is the Greek name of the angel of the abyss in Revelation 9?",
       "answer": "Apollyon",
       "accept": [
        ["apollyon"]
       ],
       "ref": "Revelation 9:11",
       "choices": ["Abaddon", "Beelzebul", "Belial"],
       "by": "claude"
      },
      {
       "id": "BT1493",
       "dok": 3,
       "q": "Which archangel argued with the devil over the body of Moses?",
       "answer": "Michael",
       "accept": [
        ["michael"]
       ],
       "ref": "Jude 1:9",
       "choices": ["Gabriel", "Raphael", "Uriel"],
       "by": "claude"
      },
      {
       "id": "BT1494",
       "dok": 3,
       "q": "Which man in 3 John loved to be first and refused to welcome others?",
       "answer": "Diotrephes",
       "accept": [
        ["diotrephes"]
       ],
       "ref": "3 John 1:9",
       "choices": ["Gaius", "Demetrius", "Alexander"],
       "by": "claude"
      },
      {
       "id": "BT1495",
       "dok": 3,
       "q": "To whom is the letter of 3 John addressed?",
       "answer": "Gaius",
       "accept": [
        ["gaius"]
       ],
       "ref": "3 John 1:1",
       "choices": ["Demetrius", "Diotrephes", "Philemon"],
       "by": "claude"
      },
      {
       "id": "BT1496",
       "dok": 3,
       "q": "How many gates does the New Jerusalem have?",
       "answer": "Twelve",
       "accept": [
        ["twelve"],
        ["12"]
       ],
       "ref": "Revelation 21:12",
       "choices": ["Four", "Seven", "Ten"],
       "by": "claude"
      },
      {
       "id": "BT1497",
       "dok": 3,
       "q": "What is the name of the star that made the waters bitter in Revelation 8?",
       "answer": "Wormwood",
       "accept": [
        ["wormwood"]
       ],
       "ref": "Revelation 8:10-11",
       "choices": ["Apollyon", "Legion", "Abaddon"],
       "by": "claude"
      },
      {
       "id": "BT1498",
       "dok": 3,
       "q": "Which two men does Paul name as the ones who opposed Moses?",
       "answer": "Jannes and Jambres",
       "accept": [
        ["jannes", "jambres"]
       ],
       "ref": "2 Timothy 3:8",
       "choices": ["Hymenaeus and Philetus", "Korah and Dathan", "Gog and Magog"],
       "by": "claude"
      },
      {
       "id": "BT1499",
       "dok": 3,
       "q": "Which apostle did Paul oppose to his face in Antioch?",
       "answer": "Peter",
       "accept": [
        ["peter"],
        ["cephas"],
        ["simon", "peter"]
       ],
       "ref": "Galatians 2:11",
       "choices": ["Barnabas", "James", "John"],
       "by": "claude"
      },
      {
       "id": "BT1500",
       "dok": 3,
       "q": "How many believers does Paul say saw the risen Jesus at one time?",
       "answer": "More than 500",
       "accept": [
        ["more", "than", "500"],
        ["500"],
        ["five", "hundred"],
        ["over", "500"]
       ],
       "ref": "1 Corinthians 15:6",
       "choices": ["More than 70", "More than 120", "More than 3,000"],
       "by": "claude"
      }
     ]
    }
   ]
  }
 ]
};
