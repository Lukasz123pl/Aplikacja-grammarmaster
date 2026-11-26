const db = require('../models');
const Lesson = db.lesson;
const Question = db.question;

async function runSeeder() {
    console.log("Rozpoczynanie wypełniania bazy danymi...");

    const sequelize = db.sequelize;

    try {
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0', null, { raw: true });

        await Question.destroy({ truncate: true });
        await Lesson.destroy({ truncate: true });

        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1', null, { raw: true });

        console.log("Wyczyszczono tabele Lessons i Questions.");

        const lesson1 = await Lesson.create({
            title: "Present Simple",
            description: "Podstawowy czas, idealny do opisywania codziennych czynności i faktów.",
            content_usage: "Używamy Present Simple do:\n- Czynności powtarzających się i nawyków (I drink coffee every morning).\n- Prawd ogólnych i faktów (The sun rises in the east).\n- Stałych stanów (She lives in London).",
            content_structure: "Twierdzenia: Podmiot + Czasownik (dla 3 os. l.poj. +s/es).\nPrzeczenia: Podmiot + do/does + not + Czasownik.\nPytania: Do/Does + Podmiot + Czasownik.",
            content_examples: "They don't play tennis.\nShe works in a bank.\nDo you like pizza?"
        });

        const lesson2 = await Lesson.create({
            title: "Present Continuous",
            description: "Czas używany do opisywania czynności odbywających się w tej chwili.",
            content_usage: "Używamy Present Continuous do:\n- Czynności wykonywanych w chwili mówienia (I am reading a book now).\n- Czynności tymczasowych (She is staying with friends this week).\n- Planów na przyszłość (We are meeting tomorrow).",
            content_structure: "Twierdzenia: Podmiot + to be (am/is/are) + Czasownik + ing.\nPrzeczenia: Podmiot + to be + not + Czasownik + ing.\nPytania: To be + Podmiot + Czasownik + ing.",
            content_examples: "They are playing outside.\nShe isn't talking.\nAre you listening?"
        });

        const lesson3 = await Lesson.create({
            title: "Present Perfect",
            description: "Czas łączący przeszłość z teraźniejszością, idealny do opisywania doświadczeń i efektów działań.",
            content_usage: "Używamy Present Perfect do:\n- Czynności, które zaszły w nieokreślonej przeszłości (I have been to Paris).\n- Czynności, które zaczęły się w przeszłości i trwają do teraz (She has lived here for ten years).\n- Rezultatów widocznych teraz (He has lost his keys).",
            content_structure: "Twierdzenia: Podmiot + have/has + Past Participle (III forma).\nPrzeczenia: Podmiot + have/has + not + Past Participle.\nPytania: Have/Has + Podmiot + Past Participle.",
            content_examples: "I have finished my work.\nHe hasn't seen that movie yet.\nHave you eaten?"
        });

        const lesson4 = await Lesson.create({
            title: "Past Simple",
            description: "Czas używany do opisywania zakończonych czynności w określonym czasie w przeszłości.",
            content_usage: "Używamy Past Simple do:\n- Pojedynczych, zakończonych czynności (I went to the cinema yesterday).\n- Ciągu zdarzeń w przeszłości (He woke up, ate breakfast, and left).\n- Nawyków w przeszłości (She always studied late when she was young).",
            content_structure: "Twierdzenia: Podmiot + Czasownik (II forma / +ed).\nPrzeczenia: Podmiot + did + not + Czasownik (forma podstawowa).\nPytania: Did + Podmiot + Czasownik (forma podstawowa).",
            content_examples: "They saw a film.\nWe didn't go out.\nDid she call?"
        });

        const lesson5 = await Lesson.create({
            title: "Past Continuous",
            description: "Czas używany do opisywania czynności, które trwały w określonym momencie w przeszłości.",
            content_usage: "Używamy Past Continuous do:\n- Czynności, która trwała w konkretnym momencie (I was watching TV at 8 PM).\n- Dwóch równoczesnych czynności (While I was cooking, he was reading).\n- Opisywania tła wydarzeń (The sun was shining and birds were singing).",
            content_structure: "Twierdzenia: Podmiot + to be (was/were) + Czasownik + ing.\nPrzeczenia: Podmiot + to be + not + Czasownik + ing.\nPytania: To be + Podmiot + Czasownik + ing.",
            content_examples: "I was driving when it started raining.\nThey were not listening.\nWas he sleeping?"
        });

        const lesson6 = await Lesson.create({
            title: "Future Simple",
            description: "Czas używany do wyrażania spontanicznych decyzji, obietnic i przewidywań.",
            content_usage: "Używamy Future Simple do:\n- Spontanicznych decyzji (I'll take the blue one).\n- Przewidywań opartych na opinii (I think it will rain tomorrow).\n- Obietnic i gróźb (I will call you later).",
            content_structure: "Twierdzenia: Podmiot + will + Czasownik (forma podstawowa).\nPrzeczenia: Podmiot + will + not (won't) + Czasownik.\nPytania: Will + Podmiot + Czasownik (forma podstawowa).",
            content_examples: "She will help you.\nWe won't be late.\nWill you come?"
        });

        const lesson7 = await Lesson.create({
            title: "Tryb Warunkowy 0 (Zero Conditional)",
            description: "Używany do opisywania praw natury, faktów i sytuacji zawsze prawdziwych.",
            content_usage: "Używamy Okresu Warunkowego 0 do:\n- Prawd naukowych i ogólnych faktów (If you heat water to 100°C, it boils).\n- Stałych związków przyczynowo-skutkowych.",
            content_structure: "Struktura: If + Present Simple, Present Simple.",
            content_examples: "If I am tired, I go to bed.\nWater freezes if the temperature is below zero."
        });

        const lesson8 = await Lesson.create({
            title: "Tryb Warunkowy 1 (First Conditional)",
            description: "Używany do opisywania realnych i możliwych sytuacji w przyszłości.",
            content_usage: "Używamy Okresu Warunkowego 1 do:\n- Warunków, które prawdopodobnie się spełnią (If it rains, we will stay home).\n- Ostrzeżeń i instrukcji.",
            content_structure: "Struktura: If + Present Simple, Future Simple.",
            content_examples: "If she studies, she will pass the exam.\nI will buy a new car if I get a raise."
        });

        const lesson9 = await Lesson.create({
            title: "Tryb Warunkowy 2 (Second Conditional)",
            description: "Używany do opisywania nierealnych lub hipotetycznych sytuacji w teraźniejszości/przyszłości.",
            content_usage: "Używamy Okresu Warunkowego 2 do:\n- Marzeń lub życzeń, które są mało prawdopodobne (If I won the lottery, I would buy a house).\n- Dawania rad (If I were you, I would apologize).",
            content_structure: "Struktura: If + Past Simple, Podmiot + would + Czasownik (forma podstawowa).",
            content_examples: "If I had a million dollars, I would travel the world.\nShe would be happier if she changed her job."
        });

        console.log("Lekcje, ćwiczenia oraz quizy dodane!");

        await Question.bulkCreate([
            {
                lessonId: lesson1.id,
                type: 'exercise',
                question_text: 'She _____ (go) to school every day.',
                options: JSON.stringify({ A: 'go', B: 'goes' }),
                correct_answer: 'goes',
            },
            {
                lessonId: lesson1.id,
                type: 'exercise',
                question_text: 'They _____ (not / like) coffee.',
                options: JSON.stringify({ A: "don't like", B: "doesn't like" }),
                correct_answer: "don't like",
            },
            {
                lessonId: lesson1.id,
                type: 'exercise',
                question_text: '_____ you play the guitar?',
                options: JSON.stringify({ A: 'Do', B: 'Does' }),
                correct_answer: 'Do',
            },
            {
                lessonId: lesson1.id,
                type: 'exercise',
                question_text: 'He _____ (watch) TV in the evenings.',
                options: JSON.stringify({ A: 'watch', B: 'watches' }),
                correct_answer: 'watches',
            },
            {
                lessonId: lesson1.id,
                type: 'exercise',
                question_text: 'We _____ (live) in London.',
                options: JSON.stringify({ A: 'live', B: 'lives' }),
                correct_answer: 'live',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({
                    A: "She go to work by bus.",
                    B: "She goes to work by bus.",
                    C: "She going to work by bus."
                }),
                correct_answer: "She goes to work by bus.",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_number: 2,
                question_text: 'Wybierz poprawne pytanie:',
                options: JSON.stringify({
                    A: "Do he play tennis?",
                    B: "Does he play tennis?",
                    C: "He play tennis?"
                }),
                correct_answer: "Does he play tennis?",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie przeczące:',
                options: JSON.stringify({
                    A: "They don't like pizza.",
                    B: "They doesn't like pizza.",
                    C: "They no like pizza."
                }),
                correct_answer: "They don't like pizza.",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Które z poniższych jest poprawne?',
                options: JSON.stringify({
                    A: "He don't work.",
                    B: "He doesn't work.",
                    C: "He no works."
                }),
                correct_answer: "He doesn't work.",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Która forma jest poprawna dla "watch" w 3. os. l. poj.?',
                options: JSON.stringify({
                    A: "watchs",
                    B: "watchies",
                    C: "watches"
                }),
                correct_answer: "watches",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Prawidłowe pytanie o "She plays the piano." to:',
                options: JSON.stringify({
                    A: "Does she play the piano?",
                    B: "Do she plays the piano?",
                    C: "She plays the piano?"
                }),
                correct_answer: "Does she play the piano?",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Wybierz formę twierdzącą:',
                options: JSON.stringify({
                    A: "They not travel.",
                    B: "They travels.",
                    C: "They travel."
                }),
                correct_answer: "They travel.",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną odpowiedź na pytanie: "Do you like coffee?"',
                options: JSON.stringify({
                    A: "Yes, I likes.",
                    B: "Yes, I do.",
                    C: "No, I doesn't."
                }),
                correct_answer: "Yes, I do.",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Gdzie popełniono błąd: "He don\'t work on Sundays."',
                options: JSON.stringify({
                    A: "He don't",
                    B: "work",
                    C: "on Sundays"
                }),
                correct_answer: "He don't",
            },
            {
                lessonId: lesson1.id,
                type: 'quiz',
                question_text: 'Pytanie do "She lives in Paris."',
                options: JSON.stringify({
                    A: "Where does she live?",
                    B: "Where do she lives?",
                    C: "Does she lives in Paris?"
                }),
                correct_answer: "Where does she live?",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson2.id,
                type: 'exercise',
                question_text: 'I _____ (read) a fascinating book now.',
                options: JSON.stringify({ A: 'am reading', B: 'is reading' }),
                correct_answer: 'am reading',
            },
            {
                lessonId: lesson2.id,
                type: 'exercise',
                question_text: 'She _____ (not / wear) a coat today.',
                options: JSON.stringify({ A: "isn't wear", B: "isn't wearing" }),
                correct_answer: "isn't wearing",
            },
            {
                lessonId: lesson2.id,
                type: 'exercise',
                question_text: '_____ they coming to the party?',
                options: JSON.stringify({ A: 'Is', B: 'Are' }),
                correct_answer: 'Are',
            },
            {
                lessonId: lesson2.id,
                type: 'exercise',
                question_text: 'We _____ (wait) for the bus at the moment.',
                options: JSON.stringify({ A: 'are waiting', B: 'wait' }),
                correct_answer: 'are waiting',
            },
            {
                lessonId: lesson2.id,
                type: 'exercise',
                question_text: 'He _____ (use) his phone right now.',
                options: JSON.stringify({ A: 'is using', B: 'uses' }),
                correct_answer: 'is using',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({
                    A: "She study now.",
                    B: "She is studying now.",
                    C: "She studies now."
                }),
                correct_answer: "She is studying now.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Prawidłowe pytanie do "We are eating dinner." to:',
                options: JSON.stringify({
                    A: "Are we eating dinner?",
                    B: "Do we eat dinner?",
                    C: "We are eating dinner?"
                }),
                correct_answer: "Are we eating dinner?",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę przeczącą:',
                options: JSON.stringify({
                    A: "They not are working.",
                    B: "They are not working.",
                    C: "They don't are working."
                }),
                correct_answer: "They are not working.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Która forma jest poprawna dla "swim" w 3. os. l. poj. (twierdzenie)?',
                options: JSON.stringify({
                    A: "is swiming",
                    B: "is swimming",
                    C: "swims"
                }),
                correct_answer: "is swimming",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Kiedy używamy Present Continuous?',
                options: JSON.stringify({
                    A: "Dla nawyków.",
                    B: "Dla czynności tymczasowych.",
                    C: "Dla faktów naukowych."
                }),
                correct_answer: "Dla czynności tymczasowych.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Poprawne zdanie z "at the moment" to:',
                options: JSON.stringify({
                    A: "I watch TV at the moment.",
                    B: "I am watch TV at the moment.",
                    C: "I am watching TV at the moment."
                }),
                correct_answer: "I am watching TV at the moment.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Wybierz prawidłową formę dla "We":',
                options: JSON.stringify({
                    A: "We is traveling.",
                    B: "We are traveling.",
                    C: "We am traveling."
                }),
                correct_answer: "We are traveling.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Które zdanie opisuje plan na przyszłość?',
                options: JSON.stringify({
                    A: "I go to Warsaw next week.",
                    B: "I am going to Warsaw next week.",
                    C: "I will go to Warsaw."
                }),
                correct_answer: "I am going to Warsaw next week.",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "Look! It ____ (rain)."',
                options: JSON.stringify({
                    A: "rain",
                    B: "is raining",
                    C: "rains"
                }),
                correct_answer: "is raining",
            },
            {
                lessonId: lesson2.id,
                type: 'quiz',
                question_text: 'Wybierz błąd w zdaniu: "She is not danceing."',
                options: JSON.stringify({
                    A: "She is not",
                    B: "danceing",
                    C: "brak błędu"
                }),
                correct_answer: "danceing",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson3.id,
                type: 'exercise',
                question_text: 'I _____ (not / see) him for ages.',
                options: JSON.stringify({ A: "haven't seen", B: "didn't see" }),
                correct_answer: "haven't seen",
            },
            {
                lessonId: lesson3.id,
                type: 'exercise',
                question_text: 'She _____ (just / finish) her presentation.',
                options: JSON.stringify({ A: "has just finished", B: "just finished" }),
                correct_answer: "has just finished",
            },
            {
                lessonId: lesson3.id,
                type: 'exercise',
                question_text: '_____ you ever been to Rome?',
                options: JSON.stringify({ A: 'Did', B: 'Have' }),
                correct_answer: 'Have',
            },
            {
                lessonId: lesson3.id,
                type: 'exercise',
                question_text: 'We _____ (live) in this house since 2010.',
                options: JSON.stringify({ A: 'have lived', B: 'lived' }),
                correct_answer: 'have lived',
            },
            {
                lessonId: lesson3.id,
                type: 'exercise',
                question_text: 'He _____ (lose) his keys.',
                options: JSON.stringify({ A: 'has lost', B: 'lost' }),
                correct_answer: 'has lost',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie (3. os. l.poj.):',
                options: JSON.stringify({
                    A: "She have seen it.",
                    B: "She has saw it.",
                    C: "She has seen it."
                }),
                correct_answer: "She has seen it.",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Które słowo kluczowe oznacza "dotąd" i pasuje do Present Perfect?',
                options: JSON.stringify({
                    A: "just",
                    B: "yet",
                    C: "ago"
                }),
                correct_answer: "yet",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Poprawna forma: The movie _____ (not / start) yet.',
                options: JSON.stringify({
                    A: "has not started",
                    B: "did not start",
                    C: "is not starting"
                }),
                correct_answer: "has not started",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Trzecia forma czasownika "go" to:',
                options: JSON.stringify({
                    A: "went",
                    B: "gone",
                    C: "going"
                }),
                correct_answer: "gone",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Kiedy używamy słowa "since"?',
                options: JSON.stringify({
                    A: "Dla określenia czasu trwania (np. 3 dni).",
                    B: "Dla określenia punktu startowego w czasie (np. od 2010 r.).",
                    C: "Dla czynności zakończonej."
                }),
                correct_answer: "Dla określenia punktu startowego w czasie (np. od 2010 r.).",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I have known him ____ three years."',
                options: JSON.stringify({
                    A: "since",
                    B: "for",
                    C: "in"
                }),
                correct_answer: "for",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Prawidłowe pytanie:',
                options: JSON.stringify({
                    A: "Have you do it?",
                    B: "Has she done it?",
                    C: "Did she done it?"
                }),
                correct_answer: "Has she done it?",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Które zdanie mówi o doświadczeniu życiowym?',
                options: JSON.stringify({
                    A: "I travel a lot.",
                    B: "I traveled last year.",
                    C: "I have traveled to five continents."
                }),
                correct_answer: "I have traveled to five continents.",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Gdzie umieszczamy słowo "ever"?',
                options: JSON.stringify({
                    A: "Na końcu zdania.",
                    B: "Przed Past Participle.",
                    C: "Przed 'have/has'."
                }),
                correct_answer: "Przed Past Participle.",
            },
            {
                lessonId: lesson3.id,
                type: 'quiz',
                question_text: 'Wybierz błąd w zdaniu: "They has gone home."',
                options: JSON.stringify({
                    A: "They",
                    B: "has",
                    C: "gone home"
                }),
                correct_answer: "has",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson4.id,
                type: 'exercise',
                question_text: 'I _____ (go) to the cinema yesterday.',
                options: JSON.stringify({ A: 'went', B: 'goed' }),
                correct_answer: 'went',
            },
            {
                lessonId: lesson4.id,
                type: 'exercise',
                question_text: 'She _____ (not / call) me back last night.',
                options: JSON.stringify({ A: "didn't called", B: "didn't call" }),
                correct_answer: "didn't call",
            },
            {
                lessonId: lesson4.id,
                type: 'exercise',
                question_text: '_____ you see the accident?',
                options: JSON.stringify({ A: 'Did', B: 'Do' }),
                correct_answer: 'Did',
            },
            {
                lessonId: lesson4.id,
                type: 'exercise',
                question_text: 'We _____ (finish) the project two weeks ago.',
                options: JSON.stringify({ A: 'finish', B: 'finished' }),
                correct_answer: 'finished',
            },
            {
                lessonId: lesson4.id,
                type: 'exercise',
                question_text: 'He _____ (read) the whole book in a day.',
                options: JSON.stringify({ A: 'read', B: 'reads' }),
                correct_answer: 'read',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę "see" w Past Simple:',
                options: JSON.stringify({ A: "saw", B: "seed", C: "seen" }),
                correct_answer: "saw",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie przeczące:',
                options: JSON.stringify({ A: "I did not ate lunch.", B: "I didn't eat lunch.", C: "I no eat lunch." }),
                correct_answer: "I didn't eat lunch.",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Słowo kluczowe "last week" używamy w:',
                options: JSON.stringify({ A: "Past Continuous", B: "Present Simple", C: "Past Simple" }),
                correct_answer: "Past Simple",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Prawidłowe pytanie do "He bought a new car." to:',
                options: JSON.stringify({ A: "Did he buy a new car?", B: "Did he bought a new car?", C: "Does he buy a new car?" }),
                correct_answer: "Did he buy a new car?",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Która forma "buy" jest poprawna w Past Simple?',
                options: JSON.stringify({ A: "buyed", B: "bought", C: "buyt" }),
                correct_answer: "bought",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({ A: "They went to the beach.", B: "They go to the beach yesterday.", C: "They have gone to the beach." }),
                correct_answer: "They went to the beach.",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Które zdanie jest niepoprawne?',
                options: JSON.stringify({ A: "She didn't like it.", B: "He didn't went.", C: "We finished early." }),
                correct_answer: "He didn't went.",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Prawidłowa odpowiedź na pytanie "Did you close the door?" to:',
                options: JSON.stringify({ A: "Yes, I did.", B: "Yes, I close.", C: "Yes, I do." }),
                correct_answer: "Yes, I did.",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I was born ____ 1995."',
                options: JSON.stringify({ A: "on", B: "at", C: "in" }),
                correct_answer: "in",
            },
            {
                lessonId: lesson4.id,
                type: 'quiz',
                question_text: 'Wybierz formę "have" w Past Simple:',
                options: JSON.stringify({ A: "haved", B: "has", C: "had" }),
                correct_answer: "had",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson5.id,
                type: 'exercise',
                question_text: 'I _____ (watch) TV when the phone rang.',
                options: JSON.stringify({ A: 'was watching', B: 'watched' }),
                correct_answer: 'was watching',
            },
            {
                lessonId: lesson5.id,
                type: 'exercise',
                question_text: 'They _____ (not / listen) to the teacher.',
                options: JSON.stringify({ A: "weren't listening", B: "wasn't listening" }),
                correct_answer: "weren't listening",
            },
            {
                lessonId: lesson5.id,
                type: 'exercise',
                question_text: '_____ she sleeping at 10 PM?',
                options: JSON.stringify({ A: 'Was', B: 'Were' }),
                correct_answer: 'Was',
            },
            {
                lessonId: lesson5.id,
                type: 'exercise',
                question_text: 'While we _____ (drive), it started snowing.',
                options: JSON.stringify({ A: 'drove', B: 'were driving' }),
                correct_answer: 'were driving',
            },
            {
                lessonId: lesson5.id,
                type: 'exercise',
                question_text: 'The sun _____ (shine) all day yesterday.',
                options: JSON.stringify({ A: 'was shining', B: 'shined' }),
                correct_answer: 'was shining',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę dla 3. os. l.poj. (She):',
                options: JSON.stringify({ A: "were reading", B: "was reading", C: "is reading" }),
                correct_answer: "was reading",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę dla "We":',
                options: JSON.stringify({ A: "We was playing.", B: "We were playing.", C: "We played." }),
                correct_answer: "We were playing.",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'W zdaniu złożonym Past Simple przerywa:',
                options: JSON.stringify({ A: "Past Perfect", B: "Past Continuous", C: "Present Continuous" }),
                correct_answer: "Past Continuous",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I was cooking dinner ____ she came home."',
                options: JSON.stringify({ A: "while", B: "when", C: "during" }),
                correct_answer: "when",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Które zdanie jest niepoprawne?',
                options: JSON.stringify({ A: "He wasn't running.", B: "I were driving.", C: "Were they talking?" }),
                correct_answer: "I were driving.",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Co jest prawidłowym przeczeniem dla "You were studying"?',
                options: JSON.stringify({ A: "You wasn't studying.", B: "You weren't studying.", C: "You didn't studying." }),
                correct_answer: "You weren't studying.",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Prawidłowe zdanie z "while":',
                options: JSON.stringify({ A: "I read a book while she watched TV.", B: "I was reading a book while she was watching TV.", C: "I was reading a book when she watched TV." }),
                correct_answer: "I was reading a book while she was watching TV.",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Pytanie do "They were chatting." to:',
                options: JSON.stringify({ A: "Was they chatting?", B: "Were they chatting?", C: "Did they chat?" }),
                correct_answer: "Were they chatting?",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Wybierz zdanie w Past Continuous:',
                options: JSON.stringify({ A: "He ran fast.", B: "He is running fast.", C: "He was running fast." }),
                correct_answer: "He was running fast.",
            },
            {
                lessonId: lesson5.id,
                type: 'quiz',
                question_text: 'Wybierz formę "sit" w Past Continuous (I):',
                options: JSON.stringify({ A: "I was sitting", B: "I was siting", C: "I were sitting" }),
                correct_answer: "I was sitting",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson6.id,
                type: 'exercise',
                question_text: 'I think it _____ (be) sunny tomorrow.',
                options: JSON.stringify({ A: "will be", B: "is" }),
                correct_answer: 'will be',
            },
            {
                lessonId: lesson6.id,
                type: 'exercise',
                question_text: 'We _____ (not / forget) your birthday, I promise.',
                options: JSON.stringify({ A: "will not forget", B: "don't forget" }),
                correct_answer: "will not forget",
            },
            {
                lessonId: lesson6.id,
                type: 'exercise',
                question_text: '_____ you help me with this box?',
                options: JSON.stringify({ A: 'Will', B: 'Are' }),
                correct_answer: 'Will',
            },
            {
                lessonId: lesson6.id,
                type: 'exercise',
                question_text: 'Wait! I _____ (open) the door for you (spontaniczna decyzja).',
                options: JSON.stringify({ A: 'open', B: 'will open' }),
                correct_answer: 'will open',
            },
            {
                lessonId: lesson6.id,
                type: 'exercise',
                question_text: 'She _____ (probably / be) late.',
                options: JSON.stringify({ A: 'is probably', B: 'will probably be' }),
                correct_answer: 'will probably be',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Który czasownik pomocniczy używamy w Future Simple?',
                options: JSON.stringify({ A: "do/does", B: "am/is/are", C: "will" }),
                correct_answer: "will",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie przeczące:',
                options: JSON.stringify({ A: "She won't coming.", B: "She won't come.", C: "She doesn't come." }),
                correct_answer: "She won't come.",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'W jakiej sytuacji użyjemy Future Simple?',
                options: JSON.stringify({ A: "Do opisania planu na dziś.", B: "Do wyrażenia obietnicy.", C: "Do opisu czynności w trakcie." }),
                correct_answer: "Do wyrażenia obietnicy.",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Prawidłowe pytanie do "They will arrive soon." to:',
                options: JSON.stringify({ A: "Do they arrive soon?", B: "Will they arrive soon?", C: "Are they arrive soon?" }),
                correct_answer: "Will they arrive soon?",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({ A: "I will helps you.", B: "I will help you.", C: "I help you tomorrow." }),
                correct_answer: "I will help you.",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Skrót od "will not" to:',
                options: JSON.stringify({ A: "wonn't", B: "won't", C: "willn't" }),
                correct_answer: "won't",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I promise I ____ tell anyone."',
                options: JSON.stringify({ A: "don't", B: "won't", C: "am not" }),
                correct_answer: "won't",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Które zdanie jest niepoprawne?',
                options: JSON.stringify({ A: "Will she come?", B: "We will going.", C: "It will rain." }),
                correct_answer: "We will going.",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Wybierz formę czasownika po "will":',
                options: JSON.stringify({ A: "Past Simple", B: "Past Participle", C: "Forma podstawowa" }),
                correct_answer: "Forma podstawowa",
            },
            {
                lessonId: lesson6.id,
                type: 'quiz',
                question_text: 'Jak przetłumaczyć: "Pójdę do kina."',
                options: JSON.stringify({ A: "I go to the cinema.", B: "I will go to the cinema.", C: "I am going to the cinema." }),
                correct_answer: "I will go to the cinema.",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson7.id,
                type: 'exercise',
                question_text: 'If you heat water, it _____ (boil).',
                options: JSON.stringify({ A: 'boils', B: 'will boil' }),
                correct_answer: 'boils',
            },
            {
                lessonId: lesson7.id,
                type: 'exercise',
                question_text: 'If I _____ (not / eat), I get hungry.',
                options: JSON.stringify({ A: "don't eat", B: "am not eat" }),
                correct_answer: "don't eat",
            },
            {
                lessonId: lesson7.id,
                type: 'exercise',
                question_text: 'If it _____ (rain), the grass gets wet.',
                options: JSON.stringify({ A: 'rain', B: 'rains' }),
                correct_answer: 'rains',
            },
            {
                lessonId: lesson7.id,
                type: 'exercise',
                question_text: 'When you mix blue and yellow, you _____ (get) green.',
                options: JSON.stringify({ A: 'get', B: 'will get' }),
                correct_answer: 'get',
            },
            {
                lessonId: lesson7.id,
                type: 'exercise',
                question_text: 'If she _____ (be) happy, she smiles.',
                options: JSON.stringify({ A: 'is', B: 'will be' }),
                correct_answer: 'is',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Jakiej struktury używamy w Zerowym Okresie Warunkowym?',
                options: JSON.stringify({ A: "Present Simple, Future Simple", B: "Present Simple, Present Simple", C: "Past Simple, would" }),
                correct_answer: "Present Simple, Present Simple",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({ A: "If you touch fire, you burn.", B: "If you touch fire, you will burn.", C: "If you touched fire, you burn." }),
                correct_answer: "If you touch fire, you burn.",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Do czego używamy Zero Conditional?',
                options: JSON.stringify({ A: "Do nierealnych życzeń.", B: "Do faktów i praw natury.", C: "Do realnych planów na przyszłość." }),
                correct_answer: "Do faktów i praw natury.",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Prawidłowe zdanie, gdy kolejność jest odwrócona:',
                options: JSON.stringify({ A: "He get sick, if he eats too much.", B: "He gets sick, if he eats too much.", C: "He gets sick, if he eat too much." }),
                correct_answer: "He gets sick, if he eats too much.",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "People die if they ____ (not / eat)."',
                options: JSON.stringify({ A: "don't eat", B: "didn't eat", C: "won't eat" }),
                correct_answer: "don't eat",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Które zdanie jest niepoprawne?',
                options: JSON.stringify({ A: "If you heat ice, it melts.", B: "If you heat ice, it will melt.", C: "If you press that button, the lights go on." }),
                correct_answer: "If you heat ice, it will melt.",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę:",',
                options: JSON.stringify({ A: "If I am late, I apologize.", B: "If I am late, I will apologize.", C: "If I was late, I apologize." }),
                correct_answer: "If I am late, I apologize.",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Czy "when" może zastąpić "if" w Zero Conditional?',
                options: JSON.stringify({ A: "Nie", B: "Tak", C: "Tylko w pytaniach" }),
                correct_answer: "Tak",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "If you mix red and white, you get ____."',
                options: JSON.stringify({ A: "yellow", B: "pink", C: "black" }),
                correct_answer: "pink",
            },
            {
                lessonId: lesson7.id,
                type: 'quiz',
                question_text: 'Wybierz zdanie w Zero Conditional:',
                options: JSON.stringify({ A: "If it snows, I will stay home.", B: "If it snowed, I would stay home.", C: "If it snows, the roads become slippery." }),
                correct_answer: "If it snows, the roads become slippery.",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson8.id,
                type: 'exercise',
                question_text: 'If I study hard, I _____ (pass) the exam.',
                options: JSON.stringify({ A: 'pass', B: 'will pass' }),
                correct_answer: 'will pass',
            },
            {
                lessonId: lesson8.id,
                type: 'exercise',
                question_text: 'If it _____ (not / rain), we will go for a walk.',
                options: JSON.stringify({ A: "doesn't rain", B: "won't rain" }),
                correct_answer: "doesn't rain",
            },
            {
                lessonId: lesson8.id,
                type: 'exercise',
                question_text: 'If she is late, I _____ (not / wait).',
                options: JSON.stringify({ A: "won't wait", B: "don't wait" }),
                correct_answer: "won't wait",
            },
            {
                lessonId: lesson8.id,
                type: 'exercise',
                question_text: 'We will miss the train unless we _____ (hurry up).',
                options: JSON.stringify({ A: 'hurry up', B: 'will hurry up' }),
                correct_answer: 'hurry up',
            },
            {
                lessonId: lesson8.id,
                type: 'exercise',
                question_text: 'If you _____ (see) John, tell him to call me.',
                options: JSON.stringify({ A: 'see', B: 'will see' }),
                correct_answer: 'see',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Jakiej struktury używamy w Pierwszym Okresie Warunkowym?',
                options: JSON.stringify({ A: "If + Present Simple, will + bezokolicznik", B: "If + Past Simple, would + bezokolicznik", C: "If + will, Future Simple" }),
                correct_answer: "If + Present Simple, will + bezokolicznik",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({ A: "If he comes, I am happy.", B: "If he comes, I will be happy.", C: "If he will come, I will be happy." }),
                correct_answer: "If he comes, I will be happy.",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Do czego używamy First Conditional?',
                options: JSON.stringify({ A: "Do opisania nierealnych życzeń.", B: "Do realnych i możliwych sytuacji w przyszłości.", C: "Do faktów naukowych." }),
                correct_answer: "Do realnych i możliwych sytuacji w przyszłości.",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Jeśli kolejność jest odwrócona, przecinek jest:',
                options: JSON.stringify({ A: "Wymagany", B: "Niewymagany", C: "Zawsze wymagany" }),
                correct_answer: "Niewymagany",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I will call you when I ____ (arrive)."',
                options: JSON.stringify({ A: "will arrive", B: "arrive", C: "arrived" }),
                correct_answer: "arrive",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Wybierz błąd w zdaniu: "If she will call, I will answer."',
                options: JSON.stringify({ A: "If she will call", B: "I will answer", C: "brak błędu" }),
                correct_answer: "If she will call",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę:",',
                options: JSON.stringify({ A: "If you don't hurry, you miss the bus.", B: "If you don't hurry, you will miss the bus.", C: "If you don't hurry, you missed the bus." }),
                correct_answer: "If you don't hurry, you will miss the bus.",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Część warunkowa (po If) wymaga czasu:',
                options: JSON.stringify({ A: "Past Simple", B: "Present Simple", C: "Future Simple" }),
                correct_answer: "Present Simple",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "I will get wet if I ____ (not / take) an umbrella."',
                options: JSON.stringify({ A: "don't take", B: "won't take", C: "didn't take" }),
                correct_answer: "don't take",
            },
            {
                lessonId: lesson8.id,
                type: 'quiz',
                question_text: 'Wybierz zdanie w First Conditional:',
                options: JSON.stringify({ A: "If I won, I would buy a house.", B: "If I win, I buy a house.", C: "If I win, I will buy a house." }),
                correct_answer: "If I win, I will buy a house.",
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson9.id,
                type: 'exercise',
                question_text: 'If I _____ (win) the lottery, I would travel the world.',
                options: JSON.stringify({ A: 'win', B: 'won' }),
                correct_answer: 'won',
            },
            {
                lessonId: lesson9.id,
                type: 'exercise',
                question_text: 'I _____ (buy) a house if I had money.',
                options: JSON.stringify({ A: "will buy", B: "would buy" }),
                correct_answer: "would buy",
            },
            {
                lessonId: lesson9.id,
                type: 'exercise',
                question_text: 'If he _____ (not / be) so busy, he would help us.',
                options: JSON.stringify({ A: "wasn't", B: "isn't" }),
                correct_answer: "wasn't",
            },
            {
                lessonId: lesson9.id,
                type: 'exercise',
                question_text: 'If I were you, I _____ (apologize).',
                options: JSON.stringify({ A: 'apologize', B: 'would apologize' }),
                correct_answer: 'would apologize',
            },
            {
                lessonId: lesson9.id,
                type: 'exercise',
                question_text: 'She _____ (change) her job if she didn\'t like it.',
                options: JSON.stringify({ A: 'would change', B: 'will change' }),
                correct_answer: 'would change',
            }
        ]);

        await Question.bulkCreate([
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Jakiej struktury używamy w Drugim Okresie Warunkowym?',
                options: JSON.stringify({ A: "If + Present Simple, would + bezokolicznik", B: "If + Past Simple, will + bezokolicznik", C: "If + Past Simple, would + bezokolicznik" }),
                correct_answer: "If + Past Simple, would + bezokolicznik",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Do czego używamy Second Conditional?',
                options: JSON.stringify({ A: "Do nierealnych i hipotetycznych sytuacji.", B: "Do realnych planów na przyszłość.", C: "Do faktów naukowych." }),
                correct_answer: "Do nierealnych i hipotetycznych sytuacji.",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Wybierz poprawne zdanie:',
                options: JSON.stringify({ A: "If I were rich, I would buy a yacht.", B: "If I was rich, I will buy a yacht.", C: "If I am rich, I would buy a yacht." }),
                correct_answer: "If I were rich, I would buy a yacht.",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'W części warunkowej dla I i He używamy zazwyczaj:',
                options: JSON.stringify({ A: "was", B: "were", C: "had" }),
                correct_answer: "were",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "What ____ you do if you lost your job?"',
                options: JSON.stringify({ A: "will", B: "would", C: "did" }),
                correct_answer: "would",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Wybierz błąd w zdaniu: "If she has time, she would join us."',
                options: JSON.stringify({ A: "If she has time", B: "she would join us", C: "brak błędu" }),
                correct_answer: "If she has time",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Wybierz poprawną formę:',
                options: JSON.stringify({ A: "If I knew her, I would talk to her.", B: "If I know her, I would talk to her.", C: "If I knew her, I will talk to her." }),
                correct_answer: "If I knew her, I would talk to her.",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Co jest prawidłowym przeczeniem w Past Simple (część warunkowa)?',
                options: JSON.stringify({ A: "didn't have", B: "wouldn't have", C: "don't have" }),
                correct_answer: "didn't have",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Uzupełnij: "She would pass if she ____ (study) harder."',
                options: JSON.stringify({ A: "studies", B: "studied", C: "will study" }),
                correct_answer: "studied",
            },
            {
                lessonId: lesson9.id,
                type: 'quiz',
                question_text: 'Jak przetłumaczyć: "Gdybym był tobą..."',
                options: JSON.stringify({ A: "If I am you...", B: "If I was you...", C: "If I were you..." }),
                correct_answer: "If I were you...",
            }
        ]);

        console.log("✔️ Wypełnianie bazy zakończone sukcesem.");

    } catch (error) {
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1', null, { raw: true });
        throw error; // Rzuć błąd dalej
    }
}

if (require.main === module) {
    runSeeder()
        .then(() => process.exit(0))
        .catch(err => {
            console.error("Błąd podczas uruchamiania seedera:", err);
            process.exit(1);
        });
} else {
    module.exports = runSeeder;
}