/**
 * 1000 Basic English Words (Book 4) - Database
 * Contains Units 1-12
 * Updated: Structure supports custom instructions and rich text formatting
 */

const bookData = {
    // =========================================================================
    // UNIT 1
    // =========================================================================
    1: {
        title: "Unit 1",
        partA: {
            words: [
                { w: "awful", i: "/ˈɔːfl/", p: "adj.", d: "very bad", e: "Sam was not proud of the awful smell coming from his shoes.", t: "糟糕的；可怕的" },
                { w: "crazy", i: "/ˈkreɪzi/", p: "adj.", d: "very strange", e: "Susan's hair looks really crazy, and she has an interview today!", t: "疯狂的；奇怪的" },
                { w: "huge", i: "/hjuːdʒ/", p: "adj.", d: "very large", e: "I will give you a million dollars if you eat this huge hamburger.", t: "巨大的" },
                { w: "moment", i: "/ˈməʊmənt/", p: "n.", d: "a short period of time", e: "I mixed the vegetables and then fried them for a few moments.", t: "片刻；瞬间" },
                { w: "odd", i: "/ɒd/", p: "adj.", d: "strange or different", e: "Lewis's choice of hair color is quite odd.", t: "古怪的" },
                { w: "pour", i: "/pɔːr/", p: "v.", d: "to fill a container with something to drink", e: "Please pour some water for me. I do not want any ice.", t: "倒（液体）" },
                { w: "regret", i: "/rɪˈɡret/", p: "v.", d: "to feel sorry about something", e: "She regrets missing the last bus home. It was a big mistake.", t: "后悔" },
                { w: "steal", i: "/stiːl/", p: "v.", d: "to take something without permission", e: "We do not share our food with our cat, but she tries to steal it.", t: "偷窃" },
                { w: "thief", i: "/θiːf/", p: "n.", d: "someone who steals", e: "Lucy saw a thief trying to climb into her neighbor's window.", t: "小偷" },
                { w: "tough", i: "/tʌf/", p: "adj.", d: "strong", e: "Max was the toughest man in our village.", t: "强硬的；坚韧的" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Ryan is a big and ______ basketball player. He is the best on our team.", opts: ["tough", "main", "awful"], ans: "tough" },
                    { q: "The accident on the busy road was ______. Many people were hurt.", opts: ["sore", "awful", "odd"], ans: "awful" },
                    { q: "Maggie found several ______ insects on the ground on her way home.", opts: ["tough", "odd", "brave"], ans: "odd" },
                    { q: "We cannot take the stairs to the top of the ______ building.", opts: ["huge", "brave", "awful"], ans: "huge" },
                    { q: "The ______ used a long rope to get down from the house.", opts: ["carrot", "thief", "moment"], ans: "thief" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "Sadie ______ saying mean things to her brother when he broke her favorite pot.", ans: "regrets" },
                    { q: "Would you ______ me a tall glass of chocolate milk, please?", ans: "pour" },
                    { q: "Why did you throw your cat into the water? Are you ______?", ans: "crazy" },
                    { q: "Could you wait a ______? I have to shut the window before we go out.", ans: "moment" },
                    { q: "You should not ______ your friends' toys. It is wrong.", ans: "steal" }
                ]
            }
        },
        partB: {
            words: [
                { w: "chance", i: "/tʃæns/", p: "n.", d: "an opportunity to do something", e: "Mia and Phil got the chance to go on a European adventure.", t: "机会" },
                { w: "extra", i: "/ˈekstrə/", p: "adj.", d: "more than is usual", e: "I have added extra cheese to make the pasta taste better.", t: "额外的" },
                { w: "hall", i: "/hɔːl/", p: "n.", d: "a large open space in a building", e: "It was possible to have a large party in the grand hall.", t: "大厅" },
                { w: "immediately", i: "/ɪˈmiːdiətli/", p: "adv.", d: "right away", e: "The workers came immediately after the accident.", t: "立刻" },
                { w: "intend", i: "/ɪnˈtend/", p: "v.", d: "to want or plan to do", e: "For good health, she intends to eat several carrots every day.", t: "打算" },
                { w: "mention", i: "/ˈmenʃn/", p: "v.", d: "to talk or write about something", e: "Jude forgot to mention that he had to leave class early.", t: "提及" },
                { w: "reaction", i: "/riˈækʃn/", p: "n.", d: "the way someone acts or feels after something happens", e: "It was a mistake to tell Jim the news. His reaction was very bad.", t: "反应" },
                { w: "score", i: "/skɔːr/", p: "v.", d: "to win a point in a game", e: "Jose scored the winning goal at last night's game.", t: "得分" },
                { w: "search", i: "/sɜːrtʃ/", p: "v.", d: "to look for", e: "Alex searched the sky for the cause of the noise.", t: "搜寻" },
                { w: "worse", i: "/wɜːrs/", p: "adj.", d: "more terrible than other things", e: "There is nothing worse than cleaning the floor.", t: "更糟的" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Julie forgot to <u>mention</u> that her brother was in the movie.", opts: ["mail", "search", "say", "kill"], ans: "say" },
                    { q: "The boy <u>intended</u> to run in the race, but he broke his leg.", opts: ["shared", "wanted", "supported", "kicked"], ans: "wanted" },
                    { q: "Oh, I did not want <u>extra</u> cheese on my pizza. Can you take it off, please?", opts: ["more", "whole", "odd", "brave"], ans: "more" },
                    { q: "Margo! You need to stop fighting with your brother <u>immediately</u>.", opts: ["possibly", "finally", "now", "after"], ans: "now" },
                    { q: "Chris got the ball and <u>scored</u> the winning goal. Everyone cheered for him.", opts: ["marched", "raised", "rolled", "made"], ans: "made" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: how someone shows emotion at some news", ans: "reaction" },
                    { q: "Lucky Joe had a(n) ______ to meet his favorite singer.", ans: "chance" },
                    { q: "Definition: to try to find something", ans: "search" },
                    { q: "Definition: even more awful", ans: "worse" },
                    { q: "Definition: not weak", ans: "tough" },
                    { q: "Definition: a huge room", ans: "hall" },
                    { q: "Roger did not think Marty would be able to ______ another point.", ans: "score" }
                ]
            }
        },
        reading: {
            title: "A Very Bad Day",
            text: `<p class='mb-4'>Today was awful. I had intended to go to soccer practice. The coach had mentioned wanting me to score more points and my needing extra practice. However, I did not get the chance to practice. Someone had stolen my soccer shoes! I searched everywhere but could not find them. I felt even worse because they were new. I really regretted bringing them.</p>
                   <p class='mb-4'>When I saw that the shoes were missing, I went to my coach immediately. His reaction was calm. He did not think it was odd for someone to steal my shoes. He said it happened a lot, and he would find the thief and make him return my shoes.</p>
                   <p>I watched my team practice. Our players are not huge, but we are all tough. I cannot wait to get my shoes back and play again.</p>`,
            questions: [
                { q: "What did the coach want the boy to do?", opts: ["Buy new shoes", "Score more points", "Search everywhere", "Regret playing soccer"], ans: "Score more points" },
                { q: "The coach did not think it was ______ for shoes to be stolen.", opts: ["tough", "awful", "huge", "odd"], ans: "odd" }
            ],
            summary: [
                { q: "The boy had a(n) ______ day.", ans: "awful" },
                { q: "The coach wanted him to ______ more points.", ans: "score" },
                { q: "He needed ______ practice.", ans: "extra" },
                { q: "Someone had ______ the boy's shoes.", ans: "stolen" },
                { q: "He ______ bringing his new shoes.", ans: "regretted" }
            ]
        }
    },

    // =========================================================================
    // UNIT 2
    // =========================================================================
    2: {
        title: "Unit 2",
        partA: {
            words: [
                { w: "bit", i: "/bɪt/", p: "n.", d: "a small piece or amount", e: "I broke the chocolate into bits so I could share it with my friends.", t: "一点；少量" },
                { w: "common", i: "/ˈkɒmən/", p: "adj.", d: "usual; happening or seen often", e: "Colds are quite common in the winter.", t: "常见的" },
                { w: "diet", i: "/ˈdaɪət/", p: "n.", d: "the food that someone usually eats", e: "I intend to have a healthier diet by eating more fruit.", t: "饮食" },
                { w: "evidence", i: "/ˈevɪdəns/", p: "n.", d: "something that shows something else is true", e: "The police found evidence that Chris was the thief.", t: "证据" },
                { w: "fit", i: "/fɪt/", p: "adj.", d: "strong and healthy", e: "They stay fit by running whenever possible.", t: "健康的" },
                { w: "limit", i: "/ˈlɪmɪt/", p: "v.", d: "to keep at a low level or keep from getting larger", e: "She has little money and must limit how much she spends.", t: "限制" },
                { w: "physical", i: "/ˈfɪzɪkl/", p: "adj.", d: "of the body", e: "Playing sports is a good way to get physical exercise.", t: "身体的" },
                { w: "poison", i: "/ˈpɔɪzn/", p: "n.", d: "something that can make you sick if eaten or drunk", e: "The symbol on the bottle says that it is poison.", t: "毒药" },
                { w: "sale", i: "/seɪl/", p: "n.", d: "the act of selling something for money", e: "There is a nice house for sale in my neighborhood.", t: "出售" },
                { w: "type", i: "/taɪp/", p: "n.", d: "a kind or variety", e: "Bakeries usually sell several different types of bread.", t: "类型" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "I like a ______ of sugar in my tea.", opts: ["bit", "moment", "sale"], ans: "bit" },
                    { q: "People use ______ to kill insects.", opts: ["ground", "evidence", "poison"], ans: "poison" },
                    { q: "Do your parents ______ how much candy you eat?", opts: ["pour", "limit", "diet"], ans: "limit" },
                    { q: "People usually have more ______ problems as they get older.", opts: ["physical", "fit", "extra"], ans: "physical" },
                    { q: "Liam wants to get ______ so he can play on the soccer team.", opts: ["odd", "fit", "common"], ans: "fit" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "Carrie made $80 from the ______ of her bike.", ans: "sale" },
                    { q: "Brown is the most ______ eye color in the world.", ans: "common" },
                    { q: "There is a lot of ______ that the earth is getting warmer.", ans: "evidence" },
                    { q: "Megan forgot to mention what ______ of ice cream to buy.", ans: "type" },
                    { q: "The ______ of an elephant does not include meat.", ans: "diet" }
                ]
            }
        },
        partB: {
            words: [
                { w: "amount", i: "/əˈmaʊnt/", p: "n.", d: "how much there is of something", e: "Make sure to use the right amount of oil to fry the food.", t: "数量" },
                { w: "cure", i: "/kjʊr/", p: "n.", d: "something that makes sick people better", e: "The new cure made John feel better almost immediately.", t: "治疗；解药" },
                { w: "disease", i: "/dɪˈziːz/", p: "n.", d: "a sickness", e: "A disease made the tree's leaves turn brown.", t: "疾病" },
                { w: "medical", i: "/ˈmedɪkl/", p: "adj.", d: "of medicine; treating people who are sick or hurt", e: "If you often have awful headaches, you should get medical help.", t: "医疗的" },
                { w: "necessary", i: "/ˈnesəsəri/", p: "adj.", d: "needed", e: "When getting ready for a trip, take only what is necessary.", t: "必要的" },
                { w: "produce", i: "/prəˈdjuːs/", p: "v.", d: "to make or cause", e: "Cars produce a lot of problems for the environment.", t: "生产；引起" },
                { w: "reduce", i: "/rɪˈdjuːs/", p: "v.", d: "to make smaller in size, number, or amount", e: "The store has reduced its prices on everything.", t: "减少" },
                { w: "serious", i: "/ˈsɪəriəs/", p: "adj.", d: "having important or dangerous possible results", e: "We saw a serious car accident this afternoon.", t: "严重的" },
                { w: "source", i: "/sɔːs/", p: "n.", d: "a person or thing that gives what is wanted or needed", e: "This river is the main source of water for many animals.", t: "来源" },
                { w: "supply", i: "/səˈplaɪ/", p: "v.", d: "to give someone something so they can use it", e: "My father supplies carrots to a restaurant in our town.", t: "供应" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Plants <u>supply</u> a lot of our food.", opts: ["pour in", "give us", "regret", "mix in"], ans: "give us" },
                    { q: "We are trying to <u>reduce</u> the amount of TV we watch.", opts: ["limit", "mention", "search", "inform"], ans: "limit" },
                    { q: "Using too much energy causes <u>serious</u> problems for the environment.", opts: ["worse", "crazy", "important", "tight"], ans: "important" },
                    { q: "Germany <u>produces</u> a lot of popular cars.", opts: ["creates", "intends", "scores", "raises"], ans: "creates" },
                    { q: "Ellen was the best <u>source</u> of ideas in our group.", opts: ["history", "product", "moment", "giver"], ans: "giver" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "The new ______ will save many people's lives.", ans: "cure" },
                    { q: "Good health is ______ for happiness.", ans: "necessary" },
                    { q: "Asia produces a large ______ of rice.", ans: "amount" },
                    { q: "Definition: a health problem", ans: "disease" },
                    { q: "Definition: describing something that has to do with doctors", ans: "medical" },
                    { q: "Always keep ______ away from children.", ans: "poison" }
                ]
            }
        },
        reading: {
            title: "Junk Food and Health",
            text: `<p class='mb-4'>Junk food includes candy, potato chips, and cookies. Eating this type of food too much is like eating poison. Today, it is common for kids to weigh too much and be less fit than children in the past. That is because their diets are worse than they used to be. This is a serious problem. Evidence shows that bad diets can cause diseases that have no cure now.</p>
                   <p class='mb-4'>What can we do? We can reduce the amount of soda we drink. Soda is mostly sugar. It does not supply our bodies with anything necessary. We should also limit snacks like potato chips. You can eat a bit of junk food sometimes. Just do not eat it every day! Schools can help, too. Some US schools have stopped the sale of soda at lunch. Do you have any other ideas?</p>`,
            questions: [
                { q: "This reading is mainly about _____", opts: ["losing weight", "signs of physical health", "kids' bad diets", "causes of disease"], ans: "kids' bad diets" },
                { q: "A problem mentioned in the reading is _____ children.", opts: ["fit", "sick", "unhappy", "heavy"], ans: "heavy" },
                { q: "Soda is _____", opts: ["part of a healthy diet", "a big source of sugar", "necessary for kids", "not really part of the problem"], ans: "a big source of sugar" },
                { q: "Some US schools do not _____", opts: ["sell soda", "produce soda", "supply free lunches", "sell lunches"], ans: "sell soda" }
            ],
            summary: [
                { q: "Eating junk food is like eating ______.", ans: "poison" },
                { q: "Kids' diets are ______ than they used to be.", ans: "worse" },
                { q: "Bad diets can cause ______.", ans: "diseases" },
                { q: "Soda does not ______ our bodies with anything necessary.", ans: "supply" },
                { q: "We should ______ snacks like potato chips.", ans: "limit" }
            ]
        }
    },

    // =========================================================================
    // UNIT 3
    // =========================================================================
    3: {
        title: "Unit 3",
        partA: {
            words: [
                { w: "castle", i: "/ˈkɑːsl/", p: "n.", d: "a large home where a king or queen usually lives", e: "Jim learned that it was common to find huge castles in the past.", t: "城堡" },
                { w: "decision", i: "/dɪˈsɪʒn/", p: "n.", d: "a choice", e: "Tim made the decision to eat the carrots to be healthier.", t: "决定" },
                { w: "empire", i: "/ˈempaɪər/", p: "n.", d: "a kingdom", e: "The Roman Empire included several hundred towns and cities.", t: "帝国" },
                { w: "explore", i: "/ɪkˈsplɔːr/", p: "v.", d: "to look at something in a careful way to learn about it", e: "The woman, who is alone, loves to explore nature.", t: "探索" },
                { w: "flight", i: "/flaɪt/", p: "n.", d: "a trip on an airplane", e: "Max and Shelly shared a flight to Mexico City last summer.", t: "航班" },
                { w: "guard", i: "/ɡɑːrd/", p: "v.", d: "to watch in order to protect", e: "Our dog Rover is guarding the house at the moment.", t: "守卫" },
                { w: "incredible", i: "/ɪnˈkredəbl/", p: "adj.", d: "very good", e: "This book mentions how incredible the beaches are in Hawaii.", t: "极好的" },
                { w: "serve", i: "/sɜːrv/", p: "v.", d: "to give someone food in a restaurant or at home", e: "They serve many types of food at this restaurant.", t: "服务；上菜" },
                { w: "skin", i: "/skɪn/", p: "n.", d: "the outer part that covers humans and animals", e: "For beautiful skin, a healthy diet and good habits are necessary.", t: "皮肤" },
                { w: "southern", i: "/ˈsʌðərn/", p: "adj.", d: "being in or toward the south", e: "The man regretted not visiting southern California last summer.", t: "南方的" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Our ______ to New York was canceled an hour ago.", opts: ["flight", "decision", "source"], ans: "flight" },
                    { q: "It is ______ how fit you have become in a short amount of time.", opts: ["common", "incredible", "southern"], ans: "incredible" },
                    { q: "Choosing which college to attend is a serious ______.", opts: ["decision", "thief", "flight"], ans: "decision" },
                    { q: "They intended to see some old ______ while on vacation.", opts: ["empires", "castles", "reactions"], ans: "castles" },
                    { q: "The small town is in the ______ part of the country.", opts: ["southern", "extra", "incredible"], ans: "southern" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "The famous actress is quite proud of her beautiful ______.", ans: "skin" },
                    { q: "The men who ______ the castle were strong and tough.", ans: "guarded" },
                    { q: "The great ______ spread from Europe to Asia.", ans: "empire" },
                    { q: "Would you care to do a little ______ of the town this afternoon?", ans: "exploring" },
                    { q: "The gentleman who ______ us in the restaurant was very helpful and polite.", ans: "served" }
                ]
            }
        },
        partB: {
            words: [
                { w: "admire", i: "/ədˈmaɪər/", p: "v.", d: "to like and think good things about others", e: "I admire my mother more than anyone else.", t: "钦佩" },
                { w: "ancient", i: "/ˈeɪnʃənt/", p: "adj.", d: "very old", e: "This city in Peru is evidence of an ancient culture.", t: "古老的" },
                { w: "attractive", i: "/əˈtræktɪv/", p: "adj.", d: "looking or sounding nice", e: "Jess is looking for an attractive dress for her party.", t: "迷人的" },
                { w: "giant", i: "/ˈdʒaɪənt/", p: "adj.", d: "very large", e: "They had the chance to ride on a giant elephant at the zoo.", t: "巨大的" },
                { w: "pack", i: "/pæk/", p: "v.", d: "to put items into a bag or suitcase to take somewhere", e: "She needs to limit the items she is packing in her suitcase.", t: "打包" },
                { w: "prefer", i: "/prɪˈfɜːr/", p: "v.", d: "to like something more than something else", e: "Gabby prefers to eat fresh fruit instead of junk food.", t: "更喜欢" },
                { w: "rent", i: "/rent/", p: "v.", d: "to pay money to use a thing that belongs to someone else", e: "They rent a nice house for a small amount of money.", t: "租用" },
                { w: "respect", i: "/rɪˈspekt/", p: "v.", d: "to think someone is special and important", e: "It is necessary to respect your teachers by listening during class.", t: "尊重" },
                { w: "view", i: "/vjuː/", p: "v.", d: "to look at or watch something", e: "Ron viewed the odd artwork in the museum.", t: "观看" },
                { w: "wave", i: "/weɪv/", p: "v.", d: "to move your hand to say hello or goodbye", e: "He waved goodbye to his parents before going back to college.", t: "挥手" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Sally's friends went to <u>view</u> her new baby at the hospital.", opts: ["prefer", "see", "wave", "search"], ans: "see" },
                    { q: "Sophie and Hal <u>preferred</u> to visit Italy instead of France.", opts: ["liked better", "reduced", "had a chance", "intended"], ans: "liked better" },
                    { q: "Ella has several <u>attractive</u> pictures hanging in her room.", opts: ["giant", "pretty", "medical", "awful"], ans: "pretty" },
                    { q: "Oh, no! I just made a <u>giant</u> mistake. I am very sorry!", opts: ["main", "proud", "physical", "huge"], ans: "huge" },
                    { q: "Do you see Tim <u>waving</u> over there? He is quite friendly.", opts: ["saying hello", "serving food", "mentioning", "stealing"], ans: "saying hello" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "We paid $800 to ______ a house in the country.", ans: "rent" },
                    { q: "Children like to ______ new places.", ans: "explore" },
                    { q: "Definition: to put things into a box", ans: "pack" },
                    { q: "Definition: where a princess might live", ans: "castle" },
                    { q: "I cut the ______ on my finger with this giant knife.", ans: "skin" }
                ]
            }
        },
        reading: {
            title: "This Year's Vacation",
            text: `<p class='mb-4'>Dear Mom, I have made a decision about this year's vacation. I am going to spend it in an ancient castle. The castle is in the southern part of England. This area, which was once part of an empire, has many places to visit. I have rented a room in the castle for a week.</p>
                   <p class='mb-4'>Outside, there is an attractive, giant garden to explore. I will be able to view all of the incredible flowers and plants there. I prefer visiting gardens to going to the beach.</p>
                   <p class='mb-4'>My flight will leave in the evening from here. It will arrive the following afternoon. I will start packing a bit closer to the date I am leaving.</p>
                   <p>I will write to you from the castle! All my love, Susan</p>`,
            questions: [
                { q: "What type of castle will Susan stay in during her vacation?", opts: ["A giant one", "An odd one", "An awful one", "An ancient one"], ans: "An ancient one" },
                { q: "Susan ______ gardens to beaches.", opts: ["views", "rents", "prefers", "explores"], ans: "prefers" }
            ],
            summary: [
                { q: "Susan will be taking a(n) ______ when she goes to Southern England.", ans: "flight" },
                { q: "She has ______ a room in an ancient castle.", ans: "rented" },
                { q: "She prefers ______ gardens to going to the beach.", ans: "visiting" },
                { q: "She will ______ the one at the castle.", ans: "explore" },
                { q: "She has not started ______ yet.", ans: "packing" }
            ]
        }
    },

    // =========================================================================
    // UNIT 4
    // =========================================================================
    4: {
        title: "Unit 4",
        partA: {
            words: [
                { w: "base", i: "/beɪs/", p: "v.", d: "to use as the starting point for something", e: "This incredible show was based on a story by a famous writer.", t: "以...为基础" },
                { w: "character", i: "/ˈkærəktər/", p: "n.", d: "a person in a book or movie", e: "The main character in my favorite TV show is a very small girl.", t: "角色" },
                { w: "clever", i: "/ˈklevər/", p: "adj.", d: "very smart", e: "Sasha's cat is very clever. It can use the computer!", t: "聪明的" },
                { w: "enemy", i: "/ˈenəmi/", p: "n.", d: "someone who hates you", e: "Helen and I used to be friends, but she is my enemy now.", t: "敌人" },
                { w: "length", i: "/leŋθ/", p: "n.", d: "how long something is from one end to the other", e: "She wants to know the length of the piece of wood.", t: "长度" },
                { w: "promise", i: "/ˈprɒmɪs/", p: "v.", d: "to tell someone that you will do something for sure", e: "Rodney promised not to tell Connie's secret.", t: "承诺" },
                { w: "quality", i: "/ˈkwɒləti/", p: "n.", d: "how good or bad something is", e: "Sam makes attractive clothes of good quality.", t: "质量" },
                { w: "regularly", i: "/ˈreɡjələli/", p: "adv.", d: "often", e: "He regularly helps his dad put away the clean towels.", t: "定期地" },
                { w: "survive", i: "/səˈvaɪv/", p: "v.", d: "to stay alive", e: "Lost in the forest, Bob survived by living like ancient humans.", t: "生存" },
                { w: "title", i: "/ˈtaɪtl/", p: "n.", d: "a name of something like a book or movie", e: "The title of her book is 'The Ancient Castle'.", t: "标题" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Marvin (promised/ admired/ based) his book on an event from ancient history.", opts: ["promised", "admired", "based"], ans: "based" },
                    { q: "The puppy (based/ preferred/ survived) without water for three days.", opts: ["based", "preferred", "survived"], ans: "survived" },
                    { q: "If I had known the poor (quality/ character/ decision) of this phone, I would not have bought it.", opts: ["quality", "character", "decision"], ans: "quality" },
                    { q: "The (enemy/ clever/ southern) thief had stolen many paintings before anyone found out.", opts: ["enemy", "clever", "southern"], ans: "clever" },
                    { q: "What is the (physical/ length/ character) of these pants?", opts: ["physical", "length", "character"], ans: "length" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "She ______ flies to southern Australia for meetings.", ans: "regularly" },
                    { q: "You can easily find any book by searching the ______ on the Internet.", ans: "title" },
                    { q: "Polly and Cliff are my favorite TV ______. Their show is the best.", ans: "characters" },
                    { q: "Susan was my ______ until we became friends in 6th grade.", ans: "enemy" },
                    { q: "Gretchen has ______ to explore the castle and park with me.", ans: "promised" }
                ]
            }
        },
        partB: {
            words: [
                { w: "adult", i: "/ˈædʌlt/", p: "n.", d: "someone who is fully grown", e: "The adult I respect the most is my mother.", t: "成年人" },
                { w: "classic", i: "/ˈklæsɪk/", p: "adj.", d: "of good quality and popular for a long time", e: "Jason enjoys driving classic cars. He owns several of them.", t: "经典的" },
                { w: "desert", i: "/dɪˈzɜːrt/", p: "v.", d: "to leave a place so it is empty", e: "They deserted the building after the terrible fire.", t: "遗弃" },
                { w: "discover", i: "/dɪˈskʌvər/", p: "v.", d: "to find", e: "She is trying to discover a cure for a serious disease.", t: "发现" },
                { w: "female", i: "/ˈfiːmeɪl/", p: "adj.", d: "being a girl or woman", e: "Mrs. Jennings prefers to visit a female doctor.", t: "女性的" },
                { w: "flow", i: "/fləʊ/", p: "v.", d: "to move like water", e: "This river flows from east to west.", t: "流动" },
                { w: "mystery", i: "/ˈmɪstri/", p: "n.", d: "something strange and not understood", e: "That strange light in the forest is a mystery.", t: "谜" },
                { w: "opinion", i: "/əˈpɪnjən/", p: "n.", d: "a belief about something", e: "It is just my opinion, but this store is the best one in the mall.", t: "观点" },
                { w: "pleasure", i: "/ˈpleʒər/", p: "n.", d: "a feeling of happiness", e: "She finds pleasure in lying in the field and looking at the sky.", t: "快乐" },
                { w: "publish", i: "/ˈpʌblɪʃ/", p: "v.", d: "to make books or magazines for sale", e: "The group worked together to publish the story.", t: "出版" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "How did I lose my shoes? It is a real <u>mystery</u>.", opts: ["unknown thing", "crazy thing", "awful thing", "serious thing"], ans: "unknown thing" },
                    { q: "The students <u>deserted</u> the playground when the bell rang.", opts: ["survived", "left", "rented", "guarded"], ans: "left" },
                    { q: "What is your <u>opinion</u> about the new music teacher?", opts: ["flight", "evidence", "decision", "thought"], ans: "thought" },
                    { q: "Martha and Joel <u>discovered</u> the source of the river.", opts: ["flowed", "viewed", "found", "promised"], ans: "found" },
                    { q: "Staying physically fit gives me great <u>pleasure</u>.", opts: ["enjoyment", "character", "community", "price"], ans: "enjoyment" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "This book has a funny ______.", ans: "title" },
                    { q: "Definition: old and well-made", ans: "classic" },
                    { q: "My mom is ______, not male.", ans: "female" },
                    { q: "Water cannot ______ up a hill.", ans: "flow" },
                    { q: "Definition: to produce something like a book", ans: "publish" },
                    { q: "Definition: what a child becomes", ans: "adult" },
                    { q: "The police officer found enough ______ to catch the thief.", ans: "evidence" }
                ]
            }
        },
        reading: {
            title: "My Favorite Book",
            text: `<p class='mb-4'>The title of this book is A Castle's Mystery. It is based on something that happened a long time ago. The main character is a female medical student. She promises to discover a cure for a terrible disease that is spreading across southern Russia. The source of the cure is in a castle deserted by an ancient prince. While she is working on the cure, a thief who is her enemy tries to steal her work. The clever woman fights to survive when the thief tries to kill her. She finally gets her work back, which allows her to save many lives.</p>
                   <p>I think both kids and adults will like this book. In my opinion, the only problem with this book is its length. It is very long, but it is still a great book. The quality of the writing is excellent.</p>`,
            questions: [
                { q: "The woman discovers _______", opts: ["a long book", "an incredible cure", "a deserted castle", "a thief with a disease"], ans: "an incredible cure" },
                { q: "In what part of Russia is the castle in the book?", opts: ["The small part", "The deserted part", "The southern part", "In town"], ans: "The southern part" },
                { q: "What does the thief do to the woman?", opts: ["He tries to kill her", "He tries to give her a cure", "He tries to steal her", "He tries to discover her"], ans: "He tries to kill her" },
                { q: "The writer thinks children and _______ will both enjoy the book.", opts: ["female students", "titles", "thieves", "adults"], ans: "adults" }
            ],
            summary: [
                { q: "The main character in the book is ______.", ans: "clever" },
                { q: "She finds the cure in a castle which has been ______.", ans: "deserted" },
                { q: "A thief tries to kill her to ______ the medicine.", ans: "steal" },
                { q: "But she ______ and later uses it to save many people.", ans: "survives" },
                { q: "It is a good book for kids and ______.", ans: "adults" }
            ]
        }
    },

    // =========================================================================
    // UNIT 5
    // =========================================================================
    5: {
        title: "Unit 5",
        partA: {
            words: [
                { w: "cough", i: "/kɒf/", p: "v.", d: "to force air out through your throat", e: "Christine usually coughs a lot when she is sick.", t: "咳嗽" },
                { w: "crowd", i: "/kraʊd/", p: "n.", d: "a large group of people", e: "The crowd found pleasure in watching a really great game.", t: "人群" },
                { w: "curious", i: "/ˈkjʊəriəs/", p: "adj.", d: "wanting to know about something", e: "Tim was curious to see what was inside the attractive red box.", t: "好奇的" },
                { w: "disappear", i: "/ˌdɪsəˈpɪr/", p: "v.", d: "not to be seen or found", e: "Jacob's picture will disappear when it starts to rain.", t: "消失" },
                { w: "edge", i: "/edʒ/", p: "n.", d: "the part of something where it ends or starts", e: "Susan stood at the edge of the cliff and looked down.", t: "边缘" },
                { w: "guide", i: "/ɡaɪd/", p: "n.", d: "someone who directs others on a trip", e: "Our guide in Paris showed us many incredible places.", t: "向导" },
                { w: "local", i: "/ˈləʊkl/", p: "adj.", d: "from the place where you live", e: "We prefer to buy our food from the local market.", t: "当地的" },
                { w: "machine", i: "/məˈʃiːn/", p: "n.", d: "something that does work using moving parts", e: "She put a small amount of clothes into the washing machine.", t: "机器" },
                { w: "native", i: "/ˈneɪtɪv/", p: "n.", d: "a person who was born or grew up in a certain place", e: "Maya is a native of a city in southern Michigan.", t: "本地人" },
                { w: "smoke", i: "/sməʊk/", p: "n.", d: "the cloud of gases that is made by fire", e: "Thick black smoke rose from the burning truck.", t: "烟" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "The smoke caused me to (explore/ cough/ disappear) badly.", opts: ["explore", "cough", "disappear"], ans: "cough" },
                    { q: "Mrs. Mackey was (curious/ local/ classic) about what we did on vacation.", opts: ["curious", "local", "classic"], ans: "curious" },
                    { q: "We could not see Ronald because he (disappeared/ promised/ coughed) in the crowd.", opts: ["disappeared", "promised", "coughed"], ans: "disappeared" },
                    { q: "Sabine regularly worked as a (character/ guide/ machine) for the hotel.", opts: ["character", "guide", "machine"], ans: "guide" },
                    { q: "It was clever of you to build this helpful (machine/ castle/ crowd).", opts: ["machine", "castle", "crowd"], ans: "machine" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "Hans burned his food, causing a lot of ______ in the kitchen.", ans: "smoke" },
                    { q: "I cannot imagine how big the ______ will be at the baseball game.", ans: "crowd" },
                    { q: "I am a(n) ______ of Canada, but I have not lived there for a long time.", ans: "native" },
                    { q: "I viewed the street below from the ______ of the roof of the tall building.", ans: "edge" },
                    { q: "We have discovered a restaurant which serves food grown by ______ farmers.", ans: "local" }
                ]
            }
        },
        partB: {
            words: [
                { w: "avenue", i: "/ˈævənjuː/", p: "n.", d: "a wide street", e: "We will go down this avenue for a few blocks before turning.", t: "大道" },
                { w: "expect", i: "/ɪkˈspekt/", p: "v.", d: "to think something is likely to happen", e: "It is cloudy, so Tim expects it to rain.", t: "预期" },
                { w: "explain", i: "/ɪkˈspleɪn/", p: "v.", d: "to make something easy to understand", e: "They explained their opinions about the plan to their boss.", t: "解释" },
                { w: "rub", i: "/rʌb/", p: "v.", d: "to press with the fingers and move them from side to side", e: "Kate rubbed lotion onto her baby's skin.", t: "擦；揉" },
                { w: "shine", i: "/ʃaɪn/", p: "v.", d: "to produce bright light", e: "The sun shines through the trees every morning.", t: "照耀" },
                { w: "strength", i: "/streŋθ/", p: "n.", d: "great physical power", e: "Rocco trains hard to build his strength and stay healthy.", t: "力量" },
                { w: "suggest", i: "/səˈdʒest/", p: "v.", d: "to say that something is good or a good idea", e: "She asked him to suggest a medicine for her cough.", t: "建议" },
                { w: "tour", i: "/tʊr/", p: "n.", d: "a journey to see several places", e: "We went on a tour of England and saw many famous places.", t: "旅行" },
                { w: "western", i: "/ˈwestən/", p: "adj.", d: "of or from the west", e: "It is a mystery why this western town is deserted.", t: "西方的" },
                { w: "wheel", i: "/wiːl/", p: "n.", d: "something round which moves by turning", e: "The wheels on our car needed a bit more air.", t: "轮子" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Ben tried to <u>explain</u> the math problem to his friend.", opts: ["publish", "make clear", "flow through", "guide"], ans: "make clear" },
                    { q: "Bree <u>rubbed</u> her head after she fell and hit it on the ground.", opts: ["moved her fingers over", "shook", "viewed closely", "hurt"], ans: "moved her fingers over" },
                    { q: "The <u>tour</u> included a visit to a small village near the mountains in Peru.", opts: ["enemy", "nation", "trip", "tradition"], ans: "trip" },
                    { q: "Excuse me. Can you <u>suggest</u> a good restaurant for fish nearby?", opts: ["share", "develop", "make a decision about", "give an idea about"], ans: "give an idea about" },
                    { q: "Which <u>avenue</u> does your grandmother live on?", opts: ["road", "diet", "hall", "adult"], ans: "road" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "California is in the ______ part of the US.", ans: "western" },
                    { q: "Definition: the end of something like a table or cliff", ans: "edge" },
                    { q: "I always eat ______ fruit.", ans: "fresh" },
                    { q: "Jennifer could not ______ why she was late for class.", ans: "explain" },
                    { q: "Definition: toughness", ans: "strength" },
                    { q: "Definition: what cars and buses have so they can drive", ans: "wheels" }
                ]
            }
        },
        reading: {
            title: "A Bus Tour",
            text: `<p class='mb-4'>We met in a big crowd by the buses outside the hotel. Everyone was curious about the tour and expected it to be a lot of fun. Dmitry, a native of Russia, was our guide. He suggested that we take a lot of pictures. He also explained that there would be many places to shop.</p>
                   <p class='mb-4'>"Oh, no!" the bus driver said. We had stopped on an avenue in a small western town. One of the bus's wheels needed to be fixed.</p>
                   <p>"We'll look around for a while," Dmitry said. Some of the local stores were open, and we were able to shop for things. The sun was shining so it was nice to walk around. When the bus was ready, we got back on and continued the tour.</p>`,
            questions: [
                { q: "What was expected of the tour?", opts: ["It would be curious", "It would be ready", "It would be local", "It would be fun"], ans: "It would be fun" },
                { q: "The tour guide was a(n) _______ of Russia.", opts: ["machine", "edge", "native", "avenue"], ans: "native" }
            ],
            summary: [
                { q: "The group met near the buses. They were going on a(n) ______.", ans: "tour" },
                { q: "Their ______ was a native of Russia.", ans: "guide" },
                { q: "The bus stopped in a little ______ town.", ans: "western" },
                { q: "The group shopped at some ______ stores.", ans: "local" },
                { q: "Then the tour continued.", ans: "" }
            ]
        }
    },

    // =========================================================================
    // UNIT 6
    // =========================================================================
    6: {
        title: "Unit 6",
        partA: {
            words: [
                { w: "cloth", i: "/klɒθ/", p: "n.", d: "something used to make clothes", e: "This store has a lot of good-quality cloth for sale.", t: "布料" },
                { w: "equal", i: "/ˈiːkwəl/", p: "adj.", d: "of the same size or number", e: "We cut the cake into equal pieces.", t: "平等的" },
                { w: "fail", i: "/feɪl/", p: "v.", d: "not to succeed", e: "Simon regretted not working hard when he failed the test.", t: "失败" },
                { w: "false", i: "/fɔːls/", p: "adj.", d: "not true", e: "He thought the story was based on fact, but it was false.", t: "错误的" },
                { w: "goods", i: "/ɡʊdz/", p: "n.", d: "things which are made and sold", e: "She found many goods at the local market.", t: "商品" },
                { w: "increase", i: "/ɪnˈkriːs/", p: "v.", d: "to make bigger or more", e: "As time passed, the tree increased in size.", t: "增加" },
                { w: "penny", i: "/ˈpeni/", p: "n.", d: "a coin equal to one cent in the US", e: "She has saved a lot of pennies to buy a new toy.", t: "便士" },
                { w: "separate", i: "/ˈsepəreɪt/", p: "v.", d: "not to be joined", e: "Kelly separated the bottles into different types for recycling.", t: "分开" },
                { w: "total", i: "/ˈtəʊtl/", p: "n.", d: "the number of everything counted", e: "There is a total of three fruits: two oranges and one apple.", t: "总数" },
                { w: "wrap", i: "/ræp/", p: "v.", d: "to cover with something", e: "Marisa promised to wrap Katy's gift before the party.", t: "包裹" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "This avenue is (increased / equal / false) in length to the street we visited yesterday.", opts: ["increased", "equal", "false"], ans: "equal" },
                    { q: "The old (wheel/ cloth/ total) on the sofa was torn and needed to be changed.", opts: ["wheel", "cloth", "total"], ans: "cloth" },
                    { q: "Bobby did so badly on his science test that he (separated/ flowed/ failed) it.", opts: ["separated", "flowed", "failed"], ans: "failed" },
                    { q: "I had to (wrap/ separate/ pack) the two boys who were fighting in the playground.", opts: ["wrap", "separate", "pack"], ans: "separate" },
                    { q: "The cost of flights to South America has (increased/ wrapped/ stolen) in the last year.", opts: ["increased", "wrapped", "stolen"], ans: "increased" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "The police did not believe the thief because everything he had told them was ______.", ans: "false" },
                    { q: "The small shop in the village has a lot of ______ for sale.", ans: "goods" },
                    { q: "She ______ her baby in a blanket before going outside.", ans: "wrapped" },
                    { q: "I found a ______ on the ground. I knew it would be a good day!", ans: "penny" },
                    { q: "The ______ for one hat and two pairs of shoes comes to $104.", ans: "total" }
                ]
            }
        },
        partB: {
            words: [
                { w: "appreciate", i: "/əˈpriːʃieɪt/", p: "v.", d: "to understand the importance of a person or thing", e: "Everyone appreciates Ted's hard work on the project.", t: "感激；欣赏" },
                { w: "avoid", i: "/əˈvɔɪd/", p: "v.", d: "to stay away from", e: "Sarah avoided Sam so she did not have to talk to him.", t: "避免" },
                { w: "convenient", i: "/kənˈviːniənt/", p: "adj.", d: "easy to do and time-saving", e: "The local stores stay open all night, which is very convenient.", t: "方便的" },
                { w: "customer", i: "/ˈkʌstəmə/", p: "n.", d: "someone who buys goods or services from a store", e: "Mark explains the difference between the items to his customer.", t: "顾客" },
                { w: "destroy", i: "/dɪˈstrɔɪ/", p: "v.", d: "to cause something to end or not be of use anymore", e: "We did not expect the road to be destroyed in the storm.", t: "破坏" },
                { w: "disappointed", i: "/ˌdɪsəˈpɔɪntɪd/", p: "adj.", d: "unhappy because something is not as you expected", e: "Her father was disappointed that she had failed her exams.", t: "失望的" },
                { w: "medium", i: "/ˈmiːdiəm/", p: "adj.", d: "of a size between big and small", e: "Most customers prefer the medium-sized cakes at Kara's bakery.", t: "中等的" },
                { w: "pattern", i: "/ˈpætn/", p: "n.", d: "colors or shapes which are repeated on something", e: "They prefer paper with a simple pattern to cover their bedroom walls.", t: "图案" },
                { w: "trick", i: "/trɪk/", p: "v.", d: "to make someone believe something that is not true", e: "Jenny tricked me when she put salt in my coffee.", t: "欺骗" },
                { w: "value", i: "/ˈvæljuː/", p: "n.", d: "how much something costs", e: "The value of houses has increased by ten percent this year.", t: "价值" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "I really <u>appreciate</u> you bringing these papers to my desk.", opts: ["rub", "discover", "disappoint", "thank"], ans: "thank" },
                    { q: "Billy, you should not <u>trick</u> people. Nobody likes it.", opts: ["say untrue things to", "be curious about", "shine on", "destroy"], ans: "say untrue things to" },
                    { q: "All of the flowers at the edge of the garden were <u>destroyed</u>.", opts: ["avoided", "protected", "damaged", "suggested"], ans: "damaged" },
                    { q: "Wow! That is an interesting <u>pattern</u> on your shirt, Stephanie.", opts: ["smoke", "sign", "avenue", "design"], ans: "design" },
                    { q: "Helen, why are you <u>avoiding</u> me? Did I do something wrong?", opts: ["keeping away from", "not appreciating", "speaking to", "disappearing from"], ans: "keeping away from" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: someone who buys things from a store", ans: "customer" },
                    { q: "I just need a(n) ______ to buy candy.", ans: "penny" },
                    { q: "Definition: feeling unhappy about something", ans: "disappointed" },
                    { q: "Definition: the price of something", ans: "value" },
                    { q: "Did you ______ Shelby's gift?", ans: "wrap" },
                    { q: "Definition: easy to do or use", ans: "convenient" },
                    { q: "Definition: not too big and not too small", ans: "medium" }
                ]
            }
        },
        reading: {
            title: "Shopping for Great Value",
            text: `<p class='mb-4'>Garage sales are a fun and convenient way to find incredible things. You might find an item of great value wrapped in a piece of old cloth or packed in a broken box. But do not get too excited. You need to be careful not to get tricked. Some people will sell broken goods at their garage sales. Look carefully if you do not want to be disappointed or waste a single penny. A smart customer will avoid low-quality goods.</p>
                   <p>I have found many things at garage sales. Once, I found two medium-sized chairs with an attractive pattern on them. I paid a total of $15 for them. But when I looked on the Internet, I discovered something. The real value of my chairs was $200!</p>`,
            questions: [
                { q: "This reading is about _____", opts: ["finding cloth", "being smart", "getting tricked", "garage sales"], ans: "garage sales" },
                { q: "People may find something of great ______ at these sales.", opts: ["total", "value", "cloth", "pattern"], ans: "value" },
                { q: "Some people may try to _______", opts: ["increase the prices of goods", "take your pennies", "trick customers", "disappoint customers"], ans: "trick customers" },
                { q: "The writer bought chairs with _____", opts: ["a pretty pattern", "a good penny", "cloth wrapping", "false value"], ans: "a pretty pattern" }
            ],
            summary: [
                { q: "People might discover an item of great ______ at a garage sale.", ans: "value" },
                { q: "There are usually many ______ for sale.", ans: "goods" },
                { q: "Sometimes people try to ______ customers.", ans: "trick" },
                { q: "Smart customers will ______ low-quality goods.", ans: "avoid" },
                { q: "The writer found chairs with a nice ______.", ans: "pattern" }
            ]
        }
    },

    // =========================================================================
    // UNIT 7
    // =========================================================================
    7: {
        title: "Unit 7",
        partA: {
            words: [
                { w: "beat", i: "/biːt/", p: "v.", d: "to win a game or contest over someone else", e: "Michelle regularly beat her husband at the video game.", t: "击败" },
                { w: "conduct", i: "/kənˈdʌkt/", p: "v.", d: "to organize and do an event or activity", e: "The experiment John conducted produced unexpected results.", t: "组织；实施" },
                { w: "confident", i: "/ˈkɒnfɪdənt/", p: "adj.", d: "believing that you are able to do something well", e: "We are confident that we can increase our test scores.", t: "自信的" },
                { w: "lead", i: "/liːd/", p: "v.", d: "to show people the way to go", e: "The tour guide is leading the people to the castle.", t: "引导" },
                { w: "lift", i: "/lɪft/", p: "v.", d: "to move to a higher place", e: "To develop his strength, Ralph lifted weights every day.", t: "举起" },
                { w: "male", i: "/meɪl/", p: "adj.", d: "being a man or boy", e: "Mr. Garcia was the first male teacher I had ever had.", t: "男性的" },
                { w: "muscle", i: "/ˈmʌsl/", p: "n.", d: "a body part that works to move arms and legs", e: "Matt exercises his muscles for a total of three hours a day.", t: "肌肉" },
                { w: "speed", i: "/spiːd/", p: "n.", d: "how fast something moves", e: "He was disappointed that his speed was too slow for him to win.", t: "速度" },
                { w: "stretch", i: "/stretʃ/", p: "v.", d: "to pull or move until tight", e: "Heather stretches her legs before her dance class begins.", t: "伸展" },
                { w: "trouble", i: "/ˈtrʌbl/", p: "n.", d: "a problem or difficulty", e: "Drivers had trouble seeing the other cars on the avenue.", t: "麻烦" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "The female dancer (stretched/ beat/ published) her muscles every night before her show.", opts: ["stretched", "beat", "published"], ans: "stretched" },
                    { q: "The crowd watched the strong man (trick/ conduct/ lift) the car out of the way.", opts: ["trick", "conduct", "lift"], ans: "lift" },
                    { q: "Silvia ran at a faster (value/ speed/ muscle) than anyone else.", opts: ["value", "speed", "muscle"], ans: "speed" },
                    { q: "Jason was not (convenient/ confident/ stretched) that he would get the job.", opts: ["convenient", "confident", "stretched"], ans: "confident" },
                    { q: "Zoe was having some (thief/ trouble/ male) with a customer at the store.", opts: ["thief", "trouble", "male"], ans: "trouble" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "We were curious to see if our new ______ dog would get along with the female ones.", ans: "male" },
                    { q: "Stephen rubbed his ______, which were sore after lifting the heavy boxes all day.", ans: "muscles" },
                    { q: "Mr. Jones ______ singing lessons after school every Wednesday in his classroom.", ans: "conducts" },
                    { q: "Lois ______ the customer to the goods he wanted to buy.", ans: "led" },
                    { q: "Our football team ______ the other team by several points in Friday's game.", ans: "beat" }
                ]
            }
        },
        partB: {
            words: [
                { w: "captain", i: "/ˈkæptɪn/", p: "n.", d: "a person who is the leader of a team", e: "Anton is the captain of our soccer team this year.", t: "队长" },
                { w: "challenge", i: "/ˈtʃælɪndʒ/", p: "n.", d: "something that is difficult to do", e: "It is a challenge for Shelly to wake up early, so she is often late.", t: "挑战" },
                { w: "complete", i: "/kəmˈpliːt/", p: "v.", d: "to finish something", e: "Sally completed her work carefully to avoid any mistakes.", t: "完成" },
                { w: "encourage", i: "/ɪnˈkʌrɪdʒ/", p: "v.", d: "to help someone feel confident", e: "The teacher encouraged her student to continue writing her story.", t: "鼓励" },
                { w: "noon", i: "/nuːn/", p: "n.", d: "12 o'clock in the daytime", e: "The next class starts at noon and ends at 2:00 p.m.", t: "中午" },
                { w: "position", i: "/pəˈzɪʃn/", p: "n.", d: "the place where a person or thing is", e: "Jen's position near the front of the room allows her to hear well.", t: "位置" },
                { w: "race", i: "/reɪs/", p: "n.", d: "a contest to decide who is the fastest", e: "It is necessary for everyone to begin the race together.", t: "比赛" },
                { w: "record", i: "/ˈrekɔːd/", p: "n.", d: "the highest or best result ever in an activity", e: "He held the record as the first person to climb this mountain.", t: "记录" },
                { w: "skill", i: "/skɪl/", p: "n.", d: "the ability to do something well", e: "It takes a bit of skill to wrap a gift well. Jenny is really good at it.", t: "技巧" },
                { w: "wing", i: "/wɪŋ/", p: "n.", d: "one of the body parts that birds and insects use to fly", e: "The bird could not fly because it had a broken wing.", t: "翅膀" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Chris won the <u>race</u> because he had trained very hard.", opts: ["penny", "running contest", "fighting contest", "world title"], ans: "running contest" },
                    { q: "That bird with the huge <u>wings</u> lives in the mountains of the western US.", opts: ["walking parts", "wheels", "airplane parts", "flying parts"], ans: "flying parts" },
                    { q: "The new <u>captain</u> will help our team win more games this season.", opts: ["person who leads a team", "pattern", "married man", "male player"], ans: "person who leads a team" },
                    { q: "It takes a lot of <u>skill</u> and practice to win an event like the Olympics.", opts: ["muscle", "exercise", "ability", "form"], ans: "ability" },
                    { q: "The students <u>completed</u> their test quickly and had time to play afterward.", opts: ["survived", "destroyed", "performed", "ended"], ans: "ended" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: how fast or slow", ans: "speed" },
                    { q: "Definition: a man or a boy", ans: "male" },
                    { q: "Definition: something which is difficult", ans: "challenge" },
                    { q: "Definition: to make someone feel they can do something", ans: "encourage" },
                    { q: "Definition: the middle part of the day", ans: "noon" },
                    { q: "The ______ for the most swimming medals belongs to Michael Phelps.", ans: "record" },
                    { q: "The best ______ on the bus is by the window.", ans: "position" }
                ]
            }
        },
        reading: {
            title: "A Letter from Camp",
            text: `<p class='mb-4'>Hi Mom and Dad, I am learning new skills at sports camp. We have a male coach for track this year. He is really nice. He conducts extra practice sessions for us. The extra time has really made me more confident when I am running. My speed is getting faster. I was having trouble with it before. I appreciate it.</p>
                   <p class='mb-4'>The coach had us complete a few races. I beat a lot of my friends, so now I am the track captain! As captain, I conduct some of the practices. I make sure everyone has stretched his or her muscles before exercising.</p>
                   <p>The coach also encourages us to beat our own records. This means we try to keep getting faster. It is a lot of work, but I am enjoying the challenge!</p>`,
            questions: [
                { q: "What is 'it' in line 5?", opts: ["Winning races", "Being team captain", "Having extra practice", "Beating records"], ans: "Having extra practice" },
                { q: "As the track captain, Carlos ______ some practices.", opts: ["conducts", "beats", "encourages", "stretches"], ans: "conducts" }
            ],
            summary: [
                { q: "Carlos is at camp. He has a(n) ______ track coach.", ans: "male" },
                { q: "Carlos's speed has increased. He became the track ______ after he won some races.", ans: "captain" },
                { q: "Everyone is ______ to beat their own records.", ans: "encouraged" },
                { q: "The camp is a lot of work, but he likes the ______.", ans: "challenge" }
            ]
        }
    },

    // =========================================================================
    // UNIT 8
    // =========================================================================
    8: {
        title: "Unit 8",
        partA: {
            words: [
                { w: "certain", i: "/ˈsɜːtn/", p: "adj.", d: "believing something strongly", e: "Sally is certain her customers will enjoy her food.", t: "确定的" },
                { w: "discuss", i: "/dɪˈskʌs/", p: "v.", d: "to talk with someone about something", e: "The students discussed their troubles with their teacher.", t: "讨论" },
                { w: "edit", i: "/ˈedɪt/", p: "v.", d: "to look at something carefully and correct any mistakes", e: "Pamela had not expected that she would need to edit her story.", t: "编辑" },
                { w: "gather", i: "/ˈɡæðə/", p: "v.", d: "to bring things or people together", e: "My family usually gathers on my grandfather's birthday.", t: "聚集" },
                { w: "image", i: "/ˈɪmɪdʒ/", p: "n.", d: "a picture", e: "Gail is confident that she can draw realistic images of clothes.", t: "图像" },
                { w: "material", i: "/məˈtɪəriəl/", p: "n.", d: "something needed to do an activity", e: "It was a challenge to gather all the materials for my art class.", t: "材料" },
                { w: "positive", i: "/ˈpɒzətɪv/", p: "adj.", d: "thinking good things", e: "Positive students can complete work quickly and easily.", t: "积极的" },
                { w: "role", i: "/rəʊl/", p: "n.", d: "a part or job someone has in an activity or event", e: "Laura was respected for her role as team captain.", t: "角色" },
                { w: "screen", i: "/skriːn/", p: "n.", d: "the part of a computer that shows images and words", e: "The man touched the screen to check his email.", t: "屏幕" },
                { w: "technology", i: "/tekˈnɒlədʒi/", p: "n.", d: "any type of useful machine invented by science", e: "Mrs. Jensen encouraged her students to use technology.", t: "技术" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Kate was curious to learn about all the new (technology/ roles/ patterns) she could use in school.", opts: ["technology", "roles", "patterns"], ans: "technology" },
                    { q: "The teacher asked Mia to (increase/ edit/ gather) her essay before turning it in.", opts: ["increase", "edit", "gather"], ans: "edit" },
                    { q: "Bill admired his new TV, which has a giant 80-inch (material/ screen/ cloth).", opts: ["material", "screen", "cloth"], ans: "screen" },
                    { q: "Are you (certain/ edited/ disappointed) that this is your book? Sara says it is hers.", opts: ["certain", "edited", "disappointed"], ans: "certain" },
                    { q: "Ralph and Walter (discussed/ gathered/ admired) how they were going to conduct the search for their missing pet.", opts: ["discussed", "gathered", "admired"], ans: "discussed" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "The owner wanted everyone to have a(n) ______ experience at her store.", ans: "positive" },
                    { q: "It is only fair that everyone in the group have an important ______.", ans: "role" },
                    { q: "You can see several ______ of castles in the newly published book.", ans: "images" },
                    { q: "Many animals ______ food in the fall to get ready for winter.", ans: "gather" },
                    { q: "Each student was given a list of the ______ for the science class.", ans: "materials" }
                ]
            }
        },
        partB: {
            words: [
                { w: "attack", i: "/əˈtæk/", p: "v.", d: "to try to hurt physically or say hurtful things", e: "When the computer stopped working, Sheryl wanted to attack it!", t: "攻击" },
                { w: "available", i: "/əˈveɪləbl/", p: "adj.", d: "able to be used", e: "There are seats available in the back for people who are late.", t: "可获得的" },
                { w: "career", i: "/kəˈrɪə/", p: "n.", d: "what a person does for his or her job", e: "You can choose any career you want. There are so many!", t: "职业" },
                { w: "connect", i: "/kəˈnekt/", p: "v.", d: "to join something with something else", e: "Marvin connects a big screen to his dad's computer.", t: "连接" },
                { w: "dictionary", i: "/ˈdɪkʃənəri/", p: "n.", d: "a book that gives definitions of words", e: "Dictionaries are helpful for finding the spelling of words.", t: "字典" },
                { w: "handle", i: "/ˈhændl/", p: "v.", d: "to deal with a person or thing", e: "Lisa is good at leading people. She knows how to handle them.", t: "处理" },
                { w: "major", i: "/ˈmeɪdʒə/", p: "adj.", d: "very important; very serious", e: "Losing the key to our car was a major problem.", t: "主要的" },
                { w: "provide", i: "/prəˈvaɪd/", p: "v.", d: "to offer or give", e: "Ms. Clark provides extra help to weaker students after school.", t: "提供" },
                { w: "section", i: "/ˈsekʃn/", p: "n.", d: "a part of something", e: "We can eat in this section of the park. Do you see the tables?", t: "部分" },
                { w: "site", i: "/saɪt/", p: "n.", d: "a spot or place, usually on the Internet", e: "There are several million sites on the Internet which sell things.", t: "站点" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "These two <u>sections</u> of my book are full of false information.", opts: ["characters", "types", "positions", "areas"], ans: "areas" },
                    { q: "I can <u>handle</u> the job alone. It is no problem.", opts: ["take care of", "beat", "deliver", "not complete"], ans: "take care of" },
                    { q: "It was a <u>major</u> mistake to go out to sea in this terrible weather.", opts: ["medium", "unique", "big", "confident"], ans: "big" },
                    { q: "I found an interesting <u>site</u> about how to stretch muscles without getting hurt.", opts: ["evidence", "place for a building", "place on the Internet", "record"], ans: "place on the Internet" },
                    { q: "Our teacher <u>provided</u> us with all the materials we needed for the work.", opts: ["helped", "gave", "led", "stretched"], ans: "gave" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: ready for use", ans: "available" },
                    { q: "Definition: a book which tells you what words mean", ans: "dictionary" },
                    { q: "I am not sure what my ______ will be on the new project.", ans: "role" },
                    { q: "Large towns are usually ______ by buses.", ans: "connected" },
                    { q: "Definition: to make changes to a piece of writing", ans: "edit" },
                    { q: "Definition: a job", ans: "career" },
                    { q: "Definition: to try to hurt someone", ans: "attack" }
                ]
            }
        },
        reading: {
            title: "Blogging",
            text: `<p class='mb-4'>Steven: Mom, can you help me? Mom: Sure, what do you need help with? Steven: I'm trying to edit my blog. But I don't know if I'm using the right word. Mom: Why don't you use an online dictionary? There are lots of sites with dictionaries available.</p>
                   <p class='mb-4'>Steven: Oh. I hadn't thought of that. Mom: What is your blog about today, Steven? Steven: I'm discussing the kinds of technology that have positive effects on kids. I've already gathered a lot of images. Here, take a look at them on my screen before I search for dictionary sites.</p>
                   <p>Mom: Wow! This looks great! I really like that you provide a section that connects to other useful sites. I think you should make writing your career! Steven: Thanks, Mom!</p>`,
            questions: [
                { q: "The boy needs to _____", opts: ["gather images", "edit his blog", "find more information", "provide sites"], ans: "edit his blog" },
                { q: "His mom suggests using _______", opts: ["a dictionary site", "the screen", "a special section", "an online discussion"], ans: "a dictionary site" },
                { q: "He is discussing technology that is ______ for kids.", opts: ["bad", "convenient", "good", "available"], ans: "good" },
                { q: "His mom likes the section that _______", opts: ["has images", "has information", "has dictionaries", "connects to other sites"], ans: "connects to other sites" }
            ],
            summary: [
                { q: "Steven is trying to ______ his blog.", ans: "edit" },
                { q: "He needs to check if he is using the right ______.", ans: "word" },
                { q: "His blog discusses ______ that is good for kids.", ans: "technology" },
                { q: "He has ______ images to use in his blog.", ans: "gathered" },
                { q: "He provides a ______ that connects to more information.", ans: "section" }
            ]
        }
    },

    // =========================================================================
    // UNIT 9
    // =========================================================================
    9: {
        title: "Unit 9",
        partA: {
            words: [
                { w: "accept", i: "/ə kˈsept/", p: "v.", d: "to take or receive", e: "Polly and Steven gladly accepted the key to their new home.", t: "接受" },
                { w: "consider", i: "/kənˈsɪdə/", p: "v.", d: "to think about carefully", e: "Christine has to consider what career she wants very carefully.", t: "考虑" },
                { w: "exist", i: "/ɪɡˈzɪst/", p: "v.", d: "to be", e: "These animals existed a long time ago. They are not alive now.", t: "存在" },
                { w: "familiar", i: "/fəˈmɪliə/", p: "adj.", d: "commonly known or seen", e: "The man looked familiar to the women gathered at the other table.", t: "熟悉的" },
                { w: "joy", i: "/dʒɔɪ/", p: "n.", d: "great happiness", e: "The role of mother brings Molly great joy.", t: "喜悦" },
                { w: "married", i: "/ˈmærid/", p: "adj.", d: "being a husband or wife", e: "They got married last Saturday. It was a beautiful event.", t: "已婚的" },
                { w: "rather", i: "/ˈrɑːðə/", p: "adv.", d: "used to say what you prefer to do or have", e: "Gloria would rather paint her nails than do her homework.", t: "宁愿" },
                { w: "represent", i: "/ˌreprɪˈzent/", p: "v.", d: "to be a symbol for something", e: "The sign represents which toilet is for women.", t: "代表" },
                { w: "root", i: "/ruːt/", p: "n.", d: "the cause of something", e: "The root of their fight was a computer. They would not share it.", t: "根源" },
                { w: "society", i: "/səˈsaɪəti/", p: "n.", d: "a group of people living in a community", e: "Tall buildings and heavy traffic are common in our modern society.", t: "社会" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Have you (considered / existed / avoided) what you will do during summer vacation?", opts: ["considered", "existed", "avoided"], ans: "considered" },
                    { q: "The band liked Tina's songs, so they (married/ accepted/ led) her as their new song writer.", opts: ["married", "accepted", "led"], ans: "accepted" },
                    { q: "This site did not (accept/ exist/ provide) last month. I believe it was created last week.", opts: ["accept", "exist", "provide"], ans: "exist" },
                    { q: "Aaron is going to (consider/ attack/ represent) our class in the school contest.", opts: ["consider", "attack", "represent"], ans: "represent" },
                    { q: "Have we met before? You look very (married/ confident/ familiar) to me.", opts: ["married", "confident", "familiar"], ans: "familiar" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "James and Louise felt great ______ when they won the final game.", ans: "joy" },
                    { q: "______ is made up of many different types of people, but we are all equal.", ans: "Society" },
                    { q: "Tonight, I would ______ cook at home than eat at a restaurant.", ans: "rather" },
                    { q: "In order to complete the work, we need to discuss the ______ of the problem.", ans: "root" },
                    { q: "You should not consider getting ______ if you still do not understand each other well.", ans: "married" }
                ]
            }
        },
        partB: {
            words: [
                { w: "band", i: "/bænd/", p: "n.", d: "a group that plays music", e: "Everyone in this band is male. There are no women or girls.", t: "乐队" },
                { w: "fortune", i: "/ˈfɔːtʃuːn/", p: "n.", d: "a large amount of money", e: "Jack earned a fortune from the new technology he developed.", t: "财富" },
                { w: "guest", i: "/ɡest/", p: "n.", d: "a person who spends time at another's home", e: "Margaret had guests at her house at noon for lunch.", t: "客人" },
                { w: "host", i: "/həʊst/", p: "n.", d: "a person who accepts guests into a home or restaurant", e: "The host prepared a lot of delicious food for his guests.", t: "主人" },
                { w: "original", i: "/əˈrɪdʒənl/", p: "adj.", d: "made or produced for the first time; new", e: "Students are encouraged to create original pieces of art.", t: "原创的" },
                { w: "peace", i: "/piːs/", p: "n.", d: "when people live together well and do not cause trouble", e: "We all respect each other and live in peace in the community.", t: "和平" },
                { w: "poem", i: "/ˈpəʊɪm/", p: "n.", d: "a type of writing which often uses rhymes like make and bake", e: "Jenna writes and edits her poems in the park near her school.", t: "诗" },
                { w: "sense", i: "/sen/", p: "v.", d: "to know something without having evidence that it is true", e: "The man sensed that someone was behind him.", t: "感觉" },
                { w: "trust", i: "/trʌst/", p: "v.", d: "to have confidence in a person or thing", e: "Rita trusted her nurse and enjoyed discussing her problems with her.", t: "信任" },
                { w: "wealthy", i: "/ˈwelθi/", p: "adj.", d: "having a large amount of money", e: "The wealthy businessman owns an airplane and an expensive car.", t: "富有的" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "Arnold invited a few <u>guests</u> to his home last weekend for a party.", opts: ["visitors", "tours", "screens", "customers"], ans: "visitors" },
                    { q: "Hector has incredible parties. He is a great <u>host</u>.", opts: ["team captain", "person who invites guests", "maker of material", "customer at a store"], ans: "person who invites guests" },
                    { q: "If you saw Jessica's house, you would know she was quite <u>wealthy</u>.", opts: ["positive", "brave", "familiar", "rich"], ans: "rich" },
                    { q: "Floyd wants to borrow $50, but I do not <u>trust</u> him to pay me back.", opts: ["believe", "encourage", "promise", "follow"], ans: "believe" },
                    { q: "Kelli did not write an <u>original</u> song. She stole my idea for the music.", opts: ["not made before", "made available", "major", "false"], ans: "not made before" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: to think about", ans: "consider" },
                    { q: "Definition: a time when people are not fighting", ans: "peace" },
                    { q: "Definition: to feel something is true without seeing it", ans: "sense" },
                    { q: "I am going to see my favorite ______ play tonight.", ans: "band" },
                    { q: "Definition: what wealthy people have", ans: "fortune" },
                    { q: "Definition: to take something when it is given to you", ans: "accept" },
                    { q: "Helga wrote a(n) ______ for her English class.", ans: "poem" }
                ]
            }
        },
        reading: {
            title: "Holiday Time",
            text: `<p class='mb-4'>Mr. Simpson asked us to consider what our favorite holiday is. I think the one that gives me the most joy is Thanksgiving. At Thanksgiving, my family spends time together. My grandparents are excellent hosts. They invite a lot of guests to their home.</p>
                   <p class='mb-4'>I think this time of year represents peace for society. We do not shout or fight. It is nice to spend time with familiar people that we trust and love. Last year, my cousins and I went to see our favorite band. They played many popular songs. Then we helped make dinner. I wrote my mom and dad an original poem. They asked me to read it at dinner. Everyone liked it.</p>`,
            questions: [
                { q: "What did Mr. Simpson ask his class to consider?", opts: ["Their favorite poem", "Their favorite band", "Their favorite gift", "Their favorite holiday"], ans: "Their favorite holiday" },
                { q: "The girl enjoys spending time with ______ on Thanksgiving.", opts: ["familiar people", "original people", "excellent people", "many people"], ans: "familiar people" }
            ],
            summary: [
                { q: "On Thanksgiving, the girl's grandparents invite many ______ to their home.", ans: "guests" },
                { q: "They are great ______.", ans: "hosts" },
                { q: "The girl enjoys being with people she ______ and loves.", ans: "trusts" },
                { q: "The year before, she wrote her parents a(n) ______ and read it during dinner.", ans: "poem" }
            ]
        }
    },

    // =========================================================================
    // UNIT 10
    // =========================================================================
    10: {
        title: "Unit 10",
        partA: {
            words: [
                { w: "blood", i: "/blʌd/", p: "n.", d: "the red liquid in your body", e: "Once a month, Ryan gives blood during his lunch break.", t: "血液" },
                { w: "business", i: "/ˈbɪznəs/", p: "n.", d: "something that makes money by selling goods or services", e: "Gus's business in the rich section of town will make a fortune.", t: "生意" },
                { w: "electronic", i: "/ɪˌlekˈtrɒnɪk/", p: "adj.", d: "relating to things that use electricity", e: "Stop using any electronic items when the plane is taking off.", t: "电子的" },
                { w: "influence", i: "/ˈɪnfluəns/", p: "n.", d: "the power to affect a person or thing", e: "Art has had a positive influence on Jennifer's career choice.", t: "影响" },
                { w: "master", i: "/ˈmɑːstə/", p: "v.", d: "to become very skilled at something", e: "Bob feels great joy when he masters new skills on his skateboard.", t: "精通" },
                { w: "pity", i: "/ˈpɪti/", p: "n.", d: "feeling sorry for another person or animal", e: "Abigail felt pity for her mother after she lost her job.", t: "同情" },
                { w: "press", i: "/pres/", p: "n.", d: "all the people and groups who provide the news", e: "The press reported on the event conducted by the city police.", t: "新闻界" },
                { w: "shoot", i: "/ʃuːt/", p: "v.", d: "to make one thing come out of another at a fast speed", e: "The children like to shoot water at one another on hot days.", t: "射击" },
                { w: "signal", i: "/ˈsɪɡnəl/", p: "v.", d: "to communicate by making a sign or sound", e: "The guide signaled for us to follow her through the park.", t: "发信号" },
                { w: "teenager", i: "/ˈtiːneɪdʒə/", p: "n.", d: "a person between the ages of thirteen and nineteen", e: "Many parents do not trust teenagers to be able to make decisions.", t: "青少年" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Reggie was able to (master / shoot / gather) the language in just a few months.", opts: ["master", "shoot", "gather"], ans: "master" },
                    { q: "Max started a new (poem / influence / business) with the money he saved.", opts: ["poem", "influence", "business"], ans: "business" },
                    { q: "I really hate seeing (pity/ society / blood). It brings back bad memories of an accident.", opts: ["pity", "society", "blood"], ans: "blood" },
                    { q: "Many (businesses / bands / teenagers) are accepted to excellent colleges every year.", opts: ["businesses", "bands", "teenagers"], ans: "teenagers" },
                    { q: "Lulu (connected / signaled / shot) to us from across the room. She had found some great seats.", opts: ["connected", "signaled", "shot"], ans: "signaled" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "This store sells ______ goods like MP3 players and cameras.", ans: "electronic" },
                    { q: "My older brother is a member of the ______ and writes for a newspaper.", ans: "press" },
                    { q: "My mother thinks the root of my problems is the bad ______ of my friend, Randal.", ans: "influence" },
                    { q: "I felt ______ for my friend when she failed her test.", ans: "pity" },
                    { q: "The thieves ______ at the police officers from inside the bank they were robbing.", ans: "shot" }
                ]
            }
        },
        partB: {
            words: [
                { w: "achieve", i: "/əˈtʃiːv/", p: "v.", d: "to get something by working hard", e: "Ray achieved excellent grades in college.", t: "实现；获得" },
                { w: "beg", i: "/beɡ/", p: "v.", d: "to ask for something again and again", e: "Lucy begged her mother for a new toy, but her mother said no.", t: "恳求" },
                { w: "control", i: "/kənˈtrəʊl/", p: "v.", d: "to be in charge of a person or thing", e: "The two wealthy men controlled a business empire.", t: "控制" },
                { w: "debate", i: "/dɪˈbeɪt/", p: "v.", d: "to exchange opinions about a topic", e: "The students debated their roles before coming to a decision.", t: "辩论" },
                { w: "improve", i: "/ɪmˈpruːv/", p: "v.", d: "to get better at something", e: "The girls' plan was to practice every day in order to improve.", t: "改善；提高" },
                { w: "similar", i: "/ˈsɪmələ/", p: "adj.", d: "almost the same", e: "The sisters look quite similar, but you can tell the difference.", t: "相似的" },
                { w: "soldier", i: "/ˈsəʊldʒə/", p: "n.", d: "a person who trains to fight for his or her country", e: "Soldiers were called in to help people who were in danger.", t: "士兵" },
                { w: "system", i: "/ˈsɪstəm/", p: "n.", d: "a group of parts that move or work together", e: "You need to have the right skills to handle this computer system.", t: "系统" },
                { w: "war", i: "/wɔːr/", p: "n.", d: "fighting between two countries or groups", e: "The men fought in the war for several years before it ended.", t: "战争" },
                { w: "warn", i: "/wɔːn/", p: "v.", d: "to tell someone to be careful", e: "Evan did not see the sign warning people about the wet floor.", t: "警告" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "They <u>debated</u> which movie to watch after dinner at the restaurant.", opts: ["suggested", "accepted", "handled", "discussed"], ans: "discussed" },
                    { q: "The band could not <u>improve</u> the sound of its music without technology.", opts: ["make better", "increase", "warn about", "sense"], ans: "make better" },
                    { q: "Our mother <u>controls</u> all of our social activities. She worries about bad influences on us.", opts: ["beats", "directs", "communicates", "gives advice on"], ans: "directs" },
                    { q: "She <u>begged</u> me to help her write the paper, but I did not have time.", opts: ["connected", "warned", "asked", "failed"], ans: "asked" },
                    { q: "Tim has brown hair, and I have red hair. We do not look <u>similar</u>.", opts: ["the same", "familiar", "any different", "certain"], ans: "the same" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "We often use the subway ______ to get around the city.", ans: "system" },
                    { q: "Definition: to give a message by moving your body", ans: "signal" },
                    { q: "Definition: to get something because of your effort", ans: "achieve" },
                    { q: "Definition: a major battle or fight between countries", ans: "war" },
                    { q: "Definition: to let someone know about danger", ans: "warn" },
                    { q: "Definition: to become great at something", ans: "master" },
                    { q: "Definition: a person in an army", ans: "soldier" }
                ]
            }
        },
        reading: {
            title: "Video Games",
            text: `<p class='mb-4'>Kids like to play video games. They play many different kinds. They can fly planes or drive cars. They can be soldiers fighting a war. Sometimes, they have to shoot an enemy to achieve a high score. There can be a lot of blood in these games. Players try to improve their scores. Many teenagers play these kinds of games every day.</p>
                   <p>The press has debated these games a lot. They do not think the games are safe for kids. Parents have been warned about them. The games might have a bad influence on their kids. Parents can try to control the games their kids play. But kids will just beg to play. Parents should discuss the games with their kids instead. This will have a more positive effect on kids.</p>`,
            questions: [
                { q: "This reading is mainly about _____", opts: ["parents controlling their kids", "the video games kids play", "ways to improve video games", "what the press debate"], ans: "the video games kids play" },
                { q: "In some games, players pretend to be _______", opts: ["teenagers", "parents", "soldiers", "cars"], ans: "soldiers" },
                { q: "The _______ thinks some games are not safe for kids.", opts: ["business", "soldier", "press", "system"], ans: "press" },
                { q: "Parents should talk to their kids and not try to _______ what they play.", opts: ["control", "beg", "improve", "fight"], ans: "control" }
            ],
            summary: [
                { q: "Kids can pretend to be ______ at war in video games.", ans: "soldiers" },
                { q: "These games can have a lot of ______.", ans: "blood" },
                { q: "People have ______ the games.", ans: "debated" },
                { q: "They warn about the bad ______ the games can have on kids.", ans: "influence" },
                { q: "Parents should discuss the games with their kids instead of ______ them.", ans: "controlling" }
            ]
        }
    },

    // =========================================================================
    // UNIT 11
    // =========================================================================
    11: {
        title: "Unit 11",
        partA: {
            words: [
                { w: "announce", i: "/əˈnaʊns/", p: "v.", d: "to make something known to many people", e: "The press has announced the birth of the baby princess.", t: "宣布" },
                { w: "bottom", i: "/ˈbɒtəm/", p: "n.", d: "the lowest point of something", e: "The man found two major problems on the bottom of my car.", t: "底部" },
                { w: "compete", i: "/kəmˈpiːt/", p: "v.", d: "to try to be better or faster than another", e: "The boys competed to see who would win the race.", t: "竞争" },
                { w: "copy", i: "/ˈkɒpi/", p: "v.", d: "to make or do the same thing as something else", e: "In the office, Rachel copies papers with a machine.", t: "复制" },
                { w: "exhibit", i: "/ɪɡˈzɪbɪt/", p: "n.", d: "something shown in a museum or for an event", e: "Lois and her friends were viewing art exhibits at the museum.", t: "展览" },
                { w: "print", i: "/prɪnt/", p: "v.", d: "to produce words or images on paper using a machine", e: "Some businesses make their fortune printing things for others.", t: "打印" },
                { w: "project", i: "/ˈprɒdʒekt/", p: "n.", d: "a planned piece of work that takes time to finish", e: "The teenagers worked together on their history project.", t: "项目" },
                { w: "proper", i: "/ˈprɒpə/", p: "adj.", d: "correct or right", e: "The proper way to recycle is to separate the different items.", t: "恰当的" },
                { w: "select", i: "/sɪˈlekt/", p: "v.", d: "to choose", e: "Ben selected one of the available images on the screen.", t: "选择" },
                { w: "sheet", i: "/ʃiːt/", p: "n.", d: "a piece of flat material like paper", e: "I prefer to write on sheets of paper. I do not trust electronic things.", t: "张；片" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "Mrs. Gomez had (selected/ copied/ improved) the winner of the contest and informed her by phone.", opts: ["selected", "copied", "improved"], ans: "selected" },
                    { q: "Henry's mom (debated/ announced/ competed) that dinner would be ready in ten minutes.", opts: ["debated", "announced", "competed"], ans: "announced" },
                    { q: "Mr. Lee encouraged us to work in groups to complete our (bands/ sheets/ projects).", opts: ["bands", "sheets", "projects"], ans: "projects" },
                    { q: "Oh! I had not considered looking for my keys in the (bottom/ sheet/ exhibit) of the drawer. Thanks!", opts: ["bottom", "sheet", "exhibit"], ans: "bottom" },
                    { q: "After I finished my essay, I (printed/ deserted/ selected) it and then edited it.", opts: ["printed", "deserted", "selected"], ans: "printed" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "Our school ______ in a huge event to help kids with serious diseases.", ans: "competed" },
                    { q: "You really need to wear the ______ shoes for running.", ans: "proper" },
                    { q: "Sid ______ a sentence from the textbook into his notebook.", ans: "copied" },
                    { q: "Patty's ______ included several pictures of soldiers at war. They were very interesting.", ans: "exhibit" },
                    { q: "Albert gave ______ of paper to everyone to use for the project.", ans: "sheets" }
                ]
            }
        },
        partB: {
            words: [
                { w: "concentrate", i: "/ˈkɒnsntreɪt/", p: "v.", d: "to put all your energy on one thing", e: "Nolan concentrated on the game and considered his next move.", t: "集中注意力" },
                { w: "maximum", i: "/ˈmæksɪməm/", p: "adj.", d: "greatest possible", e: "The police officer warned Kay about the maximum speed limit.", t: "最大的" },
                { w: "prize", i: "/praɪz/", p: "n.", d: "something you get for winning", e: "Rashid received a prize for achieving the best test scores.", t: "奖品" },
                { w: "require", i: "/rɪˈkwaɪə/", p: "v.", d: "to have to; to be necessary to do", e: "You are required to pay money to leave your car here.", t: "要求" },
                { w: "research", i: "/rɪˈsɜːtʃ/", p: "v.", d: "to study something carefully and try to discover new facts", e: "Doctors have been researching cures for many diseases.", t: "研究" },
                { w: "respond", i: "/rɪˈspɒnd/", p: "v.", d: "to answer", e: "Hanna responded to Jim's question on her cell phone.", t: "回应" },
                { w: "spell", i: "/spel/", p: "v.", d: "to write or say the letters of a word", e: "They spelled the word 'team' with their bodies.", t: "拼写" },
                { w: "state", i: "/steɪt/", p: "v.", d: "to say something", e: "Anna stated that she was happy with her new job.", t: "陈述" },
                { w: "structure", i: "/ˈstrʌktʃə/", p: "n.", d: "something that is built", e: "People debate who built this ancient structure.", t: "建筑物" },
                { w: "tool", i: "/tuːl/", p: "n.", d: "anything used to do a job", e: "Mr. Taylor has a lot of tools similar to these at his home.", t: "工具" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "We were supposed to <u>research</u> the topics for our essay before writing it.", opts: ["explore", "represent", "conduct", "intend"], ans: "explore" },
                    { q: "Jason <u>stated</u> that he did not want to go to college.", opts: ["put", "shot", "begged", "announced"], ans: "announced" },
                    { q: "The <u>maximum</u> number of students that can take this class is fifty.", opts: ["lowest", "highest", "real", "electronic"], ans: "highest" },
                    { q: "To do well in school, you need to <u>concentrate</u> on your work.", opts: ["improve", "increase", "focus", "master"], ans: "focus" },
                    { q: "Mia made a <u>structure</u> out of small pieces of wood for her project.", opts: ["system", "society", "penny", "building"], ans: "building" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "Definition: to reply", ans: "respond" },
                    { q: "Jan and Mike will ______ in the speech contest next week.", ans: "compete" },
                    { q: "They won a(n) ______.", ans: "prize" },
                    { q: "It is important to ______ words correctly.", ans: "spell" },
                    { q: "There is fruit at the ______ of my ice cream.", ans: "bottom" },
                    { q: "We are ______ to do homework.", ans: "required" },
                    { q: "I bought a new ______ for working in my yard.", ans: "tool" },
                    { q: "I should have ______ a specific topic.", ans: "selected" }
                ]
            }
        },
        reading: {
            title: "Science at School",
            text: `<p class='mb-4'>Dear Parents, I have exciting news to announce! Our class is competing in a school science contest next month. To prepare for it, first our students selected topics to research. They learned the proper way to find facts. Then they made exhibits. They really concentrated on their work!</p>
                   <p>Students will show their exhibits on March 10. The event starts at 7:00 p.m. at the school hall. Students are required to be there by 6:00. Students will describe their projects to teachers and parents. Then they will respond to any questions people ask. There are prizes to be won for the exhibits! I am very proud of our students! I hope you are, too. Mrs. Elliott</p>`,
            questions: [
                { q: "What did the students do after researching?", opts: ["They made prizes", "They announced facts", "They made exhibits", "They selected topics"], ans: "They made exhibits" },
                { q: "Why do the students need to be at school by 6:00 p.m.?", opts: ["To find facts about their projects", "To concentrate on their projects", "To get ready to show their projects", "To respond to questions"], ans: "To get ready to show their projects" }
            ],
            summary: [
                { q: "The teacher announced an event. For the event, the students ______ topics.", ans: "selected" },
                { q: "They built exhibits and ______ hard.", ans: "concentrated" },
                { q: "The students are ______ to show their exhibits on March 10.", ans: "required" },
                { q: "They will talk about their ______ to teachers and parents.", ans: "projects" }
            ]
        }
    },

    // =========================================================================
    // UNIT 12
    // =========================================================================
    12: {
        title: "Unit 12",
        partA: {
            words: [
                { w: "flood", i: "/flʌd/", p: "n.", d: "a great amount of water over land that is usually dry", e: "The awful flood destroyed several structures in our town.", t: "洪水" },
                { w: "gentle", i: "/ˈdʒentl/", p: "adj.", d: "not mean or unkind", e: "The farmers required that children be gentle with their animals.", t: "温和的" },
                { w: "melt", i: "/melt/", p: "v.", d: "to change into liquid", e: "Be careful! Your ice cream is melting. You should eat it fast!", t: "融化" },
                { w: "operate", i: "/ˈɒpəreɪt/", p: "v.", d: "to use or make something work", e: "Cody operates this huge machine on his grandparents' farm.", t: "操作" },
                { w: "recognize", i: "/ˈrekəɡnaɪz/", p: "v.", d: "to know a person or thing because it is familiar", e: "Sally recognized some of the things she saw from the train.", t: "认出" },
                { w: "remain", i: "/rɪˈmeɪn/", p: "v.", d: "to stay in one place", e: "It was windy, but Eve's hat remained on her head.", t: "保持" },
                { w: "task", i: "/tɑːsk/", p: "n.", d: "work", e: "His mom showed him how to complete the task the proper way.", t: "任务" },
                { w: "various", i: "/ˈveəriəs/", p: "adj.", d: "of different kinds", e: "We planted various flowers in front of our house this spring.", t: "各种各样的" },
                { w: "waste", i: "/weɪst/", p: "v.", d: "to use too much of something", e: "Do not waste water. Turn it off when you are not using it.", t: "浪费" },
                { w: "worth", i: "/wɜːθ/", p: "adj.", d: "having a value in money", e: "This car is worth a fortune. I do not think we will be able to buy it.", t: "值得" }
            ],
            ex1: {
                instruction: "Choose the correct word to complete each sentence.",
                items: [
                    { q: "I have written (various/ electronic/ gentle) stories in my notebook for English class.", opts: ["various", "electronic", "gentle"], ans: "various" },
                    { q: "Do not (remain/ waste/ respond) your education. Find a career that you are good at.", opts: ["remain", "waste", "respond"], ans: "waste" },
                    { q: "You look great, Wendy! I did not (control/ operate/ recognize) you until I heard your voice.", opts: ["control", "operate", "recognize"], ans: "recognize" },
                    { q: "John, come over here, please. I have a (flood/ task/ system) for you to do.", opts: ["flood", "task", "system"], ans: "task" },
                    { q: "Please have the dogs (remain/ warn/ melt) inside the house if it begins to rain.", opts: ["remain", "warn", "melt"], ans: "remain" }
                ]
            },
            ex2: {
                instruction: "Fill in the blanks with the correct words.",
                items: [
                    { q: "You need to be ______ with small children. They can get hurt easily.", ans: "gentle" },
                    { q: "The prize Leo won was ______ a lot of money.", ans: "worth" },
                    { q: "Because of all the rain, there was a(n) ______ in our backyard.", ans: "flood" },
                    { q: "Do you know how to ______ this machine? I need it to print some signs.", ans: "operate" },
                    { q: "Many things can ______ in the hot sun if you leave them outside.", ans: "melt" }
                ]
            }
        },
        partB: {
            words: [
                { w: "climate", i: "/ˈklaɪmɪt/", p: "n.", d: "the weather of a place", e: "She hated the cold climate in the northern part of the country.", t: "气候" },
                { w: "emergency", i: "/iˈmɜːdʒənsi/", p: "n.", d: "a sudden, serious event when people need help immediately", e: "People drive at maximum speed to get help during an emergency.", t: "紧急情况" },
                { w: "factory", i: "/ˈfæktri/", p: "n.", d: "a building that produces goods", e: "This factory is the root of the air problem in the area.", t: "工厂" },
                { w: "freeze", i: "/friːz/", p: "v.", d: "to turn into ice", e: "It was so cold that the lake froze all the way to the bottom.", t: "冻结" },
                { w: "population", i: "/ˌpɒpjuˈleɪʃn/", p: "n.", d: "the total number of people or animals living in a place", e: "The population of penguins has dropped rather than increased.", t: "人口" },
                { w: "recently", i: "/ˈriːsntli/", p: "adv.", d: "not long ago", e: "We recently put these plants in pots for our class project.", t: "最近" },
                { w: "responsible", i: "/rɪˈspɒnsəbl/", p: "adj.", d: "able to act correctly and make good decisions", e: "We let Alan borrow our tools because he is a responsible person.", t: "负责任的" },
                { w: "storm", i: "/stɔːm/", p: "n.", d: "a bad weather event with a lot of rain, wind, or snow", e: "The two men hurried to go inside during the storm.", t: "暴风雨" },
                { w: "stream", i: "/striːm/", p: "n.", d: "a very small river", e: "The man ran through the cool water of the stream.", t: "小溪" },
                { w: "temperature", i: "/ˈtemprətʃə/", p: "n.", d: "how hot or cold a person or thing is", e: "When Cassie is sick, her temperature rises.", t: "温度" }
            ],
            ex1: {
                instruction: "Choose the word or phrase most similar in meaning to the <u>underlined</u> word.",
                items: [
                    { q: "I discovered a <u>stream</u> running behind my grandparents' farm.", opts: ["small lake", "flowing ice", "rainwater", "little river"], ans: "little river" },
                    { q: "I left my juice outside last night in the cold. Now it has <u>frozen</u>!", opts: ["become ice", "become water", "become skin", "become rock"], ans: "become ice" },
                    { q: "Mrs. Bedford announced that students must not play near the old <u>factory</u>.", opts: ["exhibit", "system", "building", "project"], ans: "building" },
                    { q: "Teachers need to be <u>responsible</u> because they look after other people's children.", opts: ["familiar", "able to be trusted", "having skill", "showing pity"], ans: "able to be trusted" },
                    { q: "Until <u>recently</u>, Nate has been researching the culture in Africa. He is in Asia now.", opts: ["just before now", "locally", "in a similar way", "quickly"], ans: "just before now" }
                ]
            },
            ex2: {
                instruction: "Complete the sentences based on the definitions.",
                items: [
                    { q: "What is the ______ outside? It is really hot!", ans: "temperature" },
                    { q: "Definition: how many people live somewhere", ans: "population" },
                    { q: "Definition: too much water in the wrong place", ans: "flood" },
                    { q: "It was cloudy before the ______ started.", ans: "storm" },
                    { q: "Definition: something you have to do", ans: "task" },
                    { q: "In case of a(n) ______, call the police.", ans: "emergency" },
                    { q: "Definition: the local weather", ans: "climate" }
                ]
            }
        },
        reading: {
            title: "Earth Day",
            text: `<p class='mb-4'>Every April, we celebrate the earth. But the earth is in trouble. Recently, the climate in various places around the world is changing. In some cold areas, the temperature has risen. Ice melts more quickly than before. It causes more floods there. A small stream can turn into a dangerous river very quickly! We need to recognize how our actions hurt the environment. We could be moving toward a major emergency!</p>
                   <p>The human population on the earth is getting bigger and bigger. We cut down trees to build homes. Factories produce dirty smoke that goes into the air. We also waste a lot. We throw things away rather than recycle them. Our task is to protect the earth immediately. We need to be more responsible, or we will all be in trouble.</p>`,
            questions: [
                { q: "In various places, _____", opts: ["the population is huge", "the climate is changing", "people recognize their actions", "factories are burning"], ans: "the climate is changing" },
                { q: "_____ in places where ice melts faster than before.", opts: ["Smoke is produced", "People waste more", "Floods happen", "Climate changes"], ans: "Floods happen" },
                { q: "Earth's _______ is increasing all the time.", opts: ["temperature is", "task is", "population is", "factories are"], ans: "population is" },
                { q: "We _______ too much by not recycling.", opts: ["waste", "recognize", "operate", "freeze"], ans: "waste" }
            ],
            summary: [
                { q: "Earth's ______ is changing.", ans: "climate" },
                { q: "We need to ______ that there is a problem.", ans: "recognize" },
                { q: "______ give off a lot of smoke into the air.", ans: "Factories" },
                { q: "We also ______ too much by not recycling things.", ans: "waste" },
                { q: "We have the important ______ of protecting the earth.", ans: "task" }
            ]
        }
    }
};