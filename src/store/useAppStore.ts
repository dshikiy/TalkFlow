import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LessonStatus = 'locked' | 'unlocked' | 'completed' | 'in-progress';

export interface LessonStep {
  id: string;
  type: 'learn' | 'reading' | 'writing' | 'listening' | 'speaking' | 'review';
  status: 'locked' | 'unlocked' | 'completed' | 'in-progress';
  content?: any;
}

export interface Lesson {
  id: number;
  title: string;
  description: string;
  level: string;
  totalSteps: number;
  completedSteps: number;
  status: LessonStatus;
  progress: number;
  steps: LessonStep[];
}

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface AppState {
  // Auth State
  isAuthenticated: boolean;
  user: User | null;
  
  // Gamification State
  points: number;
  streak: number;
  dailyGoal: { current: number; target: number };
  
  // Preferences
  language: "EN" | "RU";

  // Lesson State
  lessons: Lesson[];
  dictionary: { id: number; word: string; phonetic: string; definition: string; translation: string; isLearned: boolean; isFavorite: boolean }[];
  
  // Actions
  login: (email: string, name?: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  addPoints: (amount: number) => void;
  completeLessonStep: (lessonId: number, stepId: string) => void;
  unlockNextLesson: () => void;
  toggleFavoriteWord: (wordId: number) => void;
  setLanguage: (lang: "EN" | "RU") => void;
}

const initialLessons: Lesson[] = [
  {
    "id": 1,
    "title": "Greetings & Basics",
    "description": "Learn how to say hello and introduce yourself.",
    "level": "Beginner",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "in-progress",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "unlocked",
        "content": {
          "words": [
            "Hello",
            "Goodbye",
            "Morning",
            "Name",
            "Nice to meet you"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "language_school",
          "location": "Global",
          "emoji": "🏫",
          "textParts": [
            "Welcome to our class! Students from all over the world are ",
            "meeting",
            " here to introduce themselves and say hello."
          ],
          "question": "Where are the students meeting?",
          "options": [
            "At a restaurant",
            "At a language school",
            "At the airport",
            "In a park"
          ],
          "correctIndex": 1,
          "explanation": "The text mentions they are at a language school."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Type a greeting in response to Flow Coach.",
          "botInit": "Hi! What is your name and how are you today?",
          "botReply": "Nice to meet you! Let's have a great lesson."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Good ",
          "suffix": ", my name is John. It is nice to meet you.",
          "expected": "morning"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Welcome to the class!",
          "personB": "Hello, my name is Aigerim. Nice to meet you!"
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate this phrase:",
          "phrase": "Nice to meet you",
          "options": [
            "How are you?",
            "Nice to meet you",
            "See you later",
            "Good morning"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 2,
    "title": "My Family",
    "description": "Talk about your family members and relationships.",
    "level": "Beginner",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Mother",
            "Father",
            "Brother",
            "Sister",
            "Parents"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "emma_smith",
          "location": "Home",
          "emoji": "👨‍👩‍👧",
          "textParts": [
            "This is my family tree! That's my ",
            "brother",
            " Lucas, and my parents are next to him."
          ],
          "question": "Who is Emma's brother?",
          "options": [
            "John",
            "Lucas",
            "David",
            "Michael"
          ],
          "correctIndex": 1,
          "explanation": "The text says 'my brother Lucas'."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Tell Flow Coach about your siblings.",
          "botInit": "Do you have a big family? Tell me about your siblings.",
          "botReply": "That sounds wonderful! Family is very important."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "My sister is younger than me, but my ",
          "suffix": " is older.",
          "expected": "brother"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Who do you live with?",
          "personB": "I live with my parents and my younger brother."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Which word means 'Parents and children'?",
          "phrase": "Family",
          "options": [
            "Friends",
            "Family",
            "Colleagues",
            "Neighbors"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 3,
    "title": "At the Restaurant",
    "description": "Order food, ask for the bill, and express preferences.",
    "level": "Beginner",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Menu",
            "Bill",
            "Order",
            "Delicious",
            "Waiter"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "foodie_guide",
          "location": "Luigi's Pizzeria",
          "emoji": "🍕",
          "textParts": [
            "Had the best pizza here! The crust was absolutely ",
            "perfect",
            " and melty."
          ],
          "question": "What did the reviewer think of the crust?",
          "options": [
            "It was burned",
            "It was perfect and melty",
            "It was too thick",
            "It was tasteless"
          ],
          "correctIndex": 1,
          "explanation": "The reviewer said the crust was perfect and melty."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Tell Flow Coach what you want to order.",
          "botInit": "I'm hungry! Let's go to a restaurant. What do you want to order?",
          "botReply": "That sounds delicious! I'll call the waiter."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "I would like a menu, please. We want to ",
          "suffix": " some pizza.",
          "expected": "order"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Did you enjoy your meal?",
          "personB": "Could we have the bill, please?"
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate this phrase:",
          "phrase": "The bill, please",
          "options": [
            "A menu please",
            "The bill, please",
            "A table for two",
            "Where is the bathroom?"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 4,
    "title": "Travel & Directions",
    "description": "Ask for directions and talk about your travels.",
    "level": "Beginner",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Airport",
            "Hotel",
            "Ticket",
            "Passport",
            "Map"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "travel_tips",
          "location": "New York",
          "emoji": "🗺️",
          "textParts": [
            "When navigating a new city, it is very easy to get lost. Always carry a ",
            "map",
            " with you!"
          ],
          "question": "What should you always carry with you?",
          "options": [
            "A lot of cash",
            "A map",
            "A heavy coat",
            "A suitcase"
          ],
          "correctIndex": 1,
          "explanation": "The guide says to always carry a map."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Give Flow Coach directions to the train station.",
          "botInit": "I am lost in the city! How do I get to the train station?",
          "botReply": "Oh, I see! Thanks for the directions."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Excuse me, where is the nearest hotel? Go straight and turn ",
          "suffix": ".",
          "expected": "left"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Hello! Can I help you?",
          "personB": "Excuse me, how do I get to the airport?"
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate this phrase:",
          "phrase": "Where is the airport?",
          "options": [
            "Where is the hotel?",
            "I need a taxi",
            "Where is the airport?",
            "Turn left"
          ],
          "correctIndex": 2
        }
      }
    ]
  },
  {
    "id": 5,
    "title": "Shopping & Clothes",
    "description": "Buy clothes and ask for sizes and prices.",
    "level": "Beginner",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Shirt",
            "Shoes",
            "Expensive",
            "Cheap",
            "Size"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "fashion_blog",
          "location": "Paris",
          "emoji": "👗",
          "textParts": [
            "Summer is here! The most popular trend right now is wearing bright ",
            "yellow",
            " shirts and dresses."
          ],
          "question": "What color is popular this summer?",
          "options": [
            "Blue",
            "Yellow",
            "Red",
            "Black"
          ],
          "correctIndex": 1,
          "explanation": "The text mentions bright yellow shirts and dresses."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Tell Flow Coach what color jacket to buy.",
          "botInit": "I need to buy a new jacket. What color should I get?",
          "botReply": "That sounds like a great color! I'll buy it."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "These shoes are too small. Do you have a bigger ",
          "suffix": "?",
          "expected": "size"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Welcome to our store. Are you looking for anything specific?",
          "personB": "How much does this shirt cost?"
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate this phrase:",
          "phrase": "How much does it cost?",
          "options": [
            "What size is it?",
            "How much does it cost?",
            "I want to buy shoes",
            "It is too expensive"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 6,
    "title": "Daily Routine",
    "description": "Describe your habits and daily schedule.",
    "level": "Intermediate",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "in-progress",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "unlocked",
        "content": {
          "words": [
            "Wake up",
            "Commute",
            "Exercise",
            "Schedule",
            "Habit"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "health_guru",
          "location": "Morning",
          "emoji": "☕",
          "textParts": [
            "Waking up early is a great ",
            "habit",
            " for success."
          ],
          "question": "What is good for success?",
          "options": [
            "Sleeping late",
            "Waking up early",
            "Eating fast food",
            "Watching TV"
          ],
          "correctIndex": 1,
          "explanation": "Waking up early is mentioned as a great habit."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Describe your morning routine.",
          "botInit": "What do you usually do in the morning?",
          "botReply": "That sounds like a productive morning!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "I usually take the train to ",
          "suffix": " to work.",
          "expected": "commute"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "When do you wake up?",
          "personB": "I wake up at 7 AM every day."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What does 'Commute' mean?",
          "phrase": "Commute",
          "options": [
            "To travel to work",
            "To sleep",
            "To eat",
            "To exercise"
          ],
          "correctIndex": 0
        }
      }
    ]
  },
  {
    "id": 7,
    "title": "Health & Fitness",
    "description": "Talk about going to the gym and staying healthy.",
    "level": "Intermediate",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Muscle",
            "Diet",
            "Workout",
            "Protein",
            "Stamina"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "gym_rat",
          "location": "Gym",
          "emoji": "🏋️",
          "textParts": [
            "Just finished an intense ",
            "workout",
            " session!"
          ],
          "question": "What did they finish?",
          "options": [
            "A meal",
            "A workout",
            "A movie",
            "A nap"
          ],
          "correctIndex": 1,
          "explanation": "They finished an intense workout."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Give Flow Coach fitness advice.",
          "botInit": "I want to get stronger. What should I do?",
          "botReply": "Thanks, I will start lifting weights!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Eating a balanced ",
          "suffix": " is important.",
          "expected": "diet"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "How often do you exercise?",
          "personB": "I go to the gym three times a week."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate:",
          "phrase": "Intense workout",
          "options": [
            "Light exercise",
            "Intense workout",
            "Healthy food",
            "Deep sleep"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 8,
    "title": "Work & Careers",
    "description": "Discuss professions, meetings, and office life.",
    "level": "Intermediate",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Meeting",
            "Deadline",
            "Manager",
            "Promotion",
            "Salary"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "office_life",
          "location": "Downtown",
          "emoji": "💼",
          "textParts": [
            "We have a very strict ",
            "deadline",
            " for this project."
          ],
          "question": "What is strict?",
          "options": [
            "The manager",
            "The deadline",
            "The salary",
            "The meeting"
          ],
          "correctIndex": 1,
          "explanation": "The deadline is strict."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Reschedule a meeting.",
          "botInit": "Can we meet at 2 PM today?",
          "botReply": "No problem, we can meet tomorrow instead."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "I asked my boss for a ",
          "suffix": ".",
          "expected": "promotion"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "What do you do for a living?",
          "personB": "I work as a software engineer."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What is a 'deadline'?",
          "phrase": "Deadline",
          "options": [
            "Time limit",
            "A line of people",
            "A dead end",
            "A boss"
          ],
          "correctIndex": 0
        }
      }
    ]
  },
  {
    "id": 9,
    "title": "Technology",
    "description": "Talk about computers, internet, and gadgets.",
    "level": "Intermediate",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Software",
            "Hardware",
            "Network",
            "Browser",
            "Download"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "tech_news",
          "location": "Silicon Valley",
          "emoji": "💻",
          "textParts": [
            "You need to update your ",
            "software",
            " to fix the bug."
          ],
          "question": "What needs to be updated?",
          "options": [
            "Hardware",
            "Software",
            "Network",
            "Monitor"
          ],
          "correctIndex": 1,
          "explanation": "The software needs to be updated."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Help Flow Coach with a computer problem.",
          "botInit": "My computer is very slow. What should I do?",
          "botReply": "Good idea, I'll try restarting it."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "I need to ",
          "suffix": " the new app.",
          "expected": "download"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Is the Wi-Fi working?",
          "personB": "Yes, the network is very fast today."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate:",
          "phrase": "Download a file",
          "options": [
            "Delete a file",
            "Download a file",
            "Open a file",
            "Close a file"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 10,
    "title": "Weather & Seasons",
    "description": "Describe the climate and seasonal activities.",
    "level": "Intermediate",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Sunny",
            "Cloudy",
            "Raincoat",
            "Freezing",
            "Humid"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "weather_guy",
          "location": "London",
          "emoji": "🌧️",
          "textParts": [
            "It's raining heavily, don't forget your ",
            "raincoat",
            "!"
          ],
          "question": "What should you not forget?",
          "options": [
            "Sunglasses",
            "Raincoat",
            "Shorts",
            "Sandals"
          ],
          "correctIndex": 1,
          "explanation": "You need a raincoat."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Talk about the weather.",
          "botInit": "What is the weather like in your city today?",
          "botReply": "Wow, it sounds like a beautiful day!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "It is absolutely ",
          "suffix": " outside today!",
          "expected": "freezing"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Is it going to rain later?",
          "personB": "Yes, it looks very cloudy."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What does 'Freezing' mean?",
          "phrase": "Freezing",
          "options": [
            "Very hot",
            "Very cold",
            "Rainy",
            "Windy"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 11,
    "title": "Environment & Ecology",
    "description": "Discuss global warming, recycling, and nature.",
    "level": "Advanced",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "in-progress",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "unlocked",
        "content": {
          "words": [
            "Pollution",
            "Recycle",
            "Sustainability",
            "Emission",
            "Conservation"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "eco_warrior",
          "location": "Earth",
          "emoji": "🌍",
          "textParts": [
            "We must focus on ",
            "sustainability",
            " to save the planet."
          ],
          "question": "What must we focus on?",
          "options": [
            "Pollution",
            "Deforestation",
            "Sustainability",
            "Emissions"
          ],
          "correctIndex": 2,
          "explanation": "The focus must be on sustainability."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Explain why recycling is important.",
          "botInit": "Why should we bother recycling plastic?",
          "botReply": "That makes a lot of sense. I'll recycle more!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Reducing carbon ",
          "suffix": " is our top priority.",
          "expected": "emissions"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "What are the effects of global warming?",
          "personB": "Sea levels are rising due to melting ice caps."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What is 'Conservation'?",
          "phrase": "Conservation",
          "options": [
            "Destroying nature",
            "Protecting nature",
            "Building factories",
            "Polluting rivers"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 12,
    "title": "Art & Culture",
    "description": "Analyze literature, paintings, and cultural history.",
    "level": "Advanced",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Masterpiece",
            "Exhibition",
            "Abstract",
            "Aesthetic",
            "Heritage"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "art_critic",
          "location": "Louvre",
          "emoji": "🎨",
          "textParts": [
            "The new ",
            "exhibition",
            " features incredible modern art."
          ],
          "question": "What features modern art?",
          "options": [
            "The movie",
            "The exhibition",
            "The book",
            "The song"
          ],
          "correctIndex": 1,
          "explanation": "The exhibition features the art."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Describe your favorite type of art.",
          "botInit": "Do you prefer classical or modern art?",
          "botReply": "Fascinating perspective on aesthetics!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "This painting is a true ",
          "suffix": " of the Renaissance.",
          "expected": "masterpiece"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "What do you think of abstract art?",
          "personB": "I think it allows for diverse interpretations."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate:",
          "phrase": "Cultural heritage",
          "options": [
            "Modern aesthetic",
            "Cultural heritage",
            "Art exhibition",
            "Abstract masterpiece"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 13,
    "title": "Emotions & Psychology",
    "description": "Express complex feelings and mental states.",
    "level": "Advanced",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Anxiety",
            "Empathy",
            "Cognitive",
            "Resilience",
            "Nostalgia"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "mind_dr",
          "location": "Clinic",
          "emoji": "🧠",
          "textParts": [
            "Building psychological ",
            "resilience",
            " helps you bounce back from failure."
          ],
          "question": "What helps you bounce back?",
          "options": [
            "Anxiety",
            "Resilience",
            "Empathy",
            "Nostalgia"
          ],
          "correctIndex": 1,
          "explanation": "Resilience helps you bounce back."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Give advice on dealing with stress.",
          "botInit": "I feel overwhelmed with work. Any advice?",
          "botReply": "I will try those relaxation techniques, thanks!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Listening to old songs fills me with ",
          "suffix": ".",
          "expected": "nostalgia"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "Why is empathy important?",
          "personB": "It allows us to truly understand others' feelings."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What does 'Cognitive' relate to?",
          "phrase": "Cognitive",
          "options": [
            "Physical strength",
            "Mental processes",
            "Emotional pain",
            "Social status"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 14,
    "title": "Politics & Society",
    "description": "Debate societal issues and government policies.",
    "level": "Advanced",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Democracy",
            "Legislation",
            "Citizen",
            "Debate",
            "Economy"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "news_daily",
          "location": "Capital",
          "emoji": "🏛️",
          "textParts": [
            "The new ",
            "legislation",
            " aims to reduce taxes for small businesses."
          ],
          "question": "What aims to reduce taxes?",
          "options": [
            "The president",
            "The citizen",
            "The legislation",
            "The debate"
          ],
          "correctIndex": 2,
          "explanation": "The legislation aims to reduce taxes."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Share your view on the economy.",
          "botInit": "Do you think the current economic policies are effective?",
          "botReply": "That's a very well-reasoned argument."
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "Every ",
          "suffix": " has the right to vote.",
          "expected": "citizen"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "What is the core principle of democracy?",
          "personB": "It's a system where power is vested in the people."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "Translate:",
          "phrase": "Public debate",
          "options": [
            "Secret meeting",
            "Public debate",
            "Economic crisis",
            "New legislation"
          ],
          "correctIndex": 1
        }
      }
    ]
  },
  {
    "id": 15,
    "title": "Science & Space",
    "description": "Explore the universe, physics, and discovery.",
    "level": "Advanced",
    "totalSteps": 6,
    "completedSteps": 0,
    "status": "locked",
    "progress": 0,
    "steps": [
      {
        "id": "learn",
        "type": "learn",
        "status": "locked",
        "content": {
          "words": [
            "Galaxy",
            "Gravity",
            "Hypothesis",
            "Quantum",
            "Telescope"
          ]
        }
      },
      {
        "id": "reading",
        "type": "reading",
        "status": "locked",
        "content": {
          "author": "astro_nerd",
          "location": "Observatory",
          "emoji": "🚀",
          "textParts": [
            "We observed a distant ",
            "galaxy",
            " using the new telescope."
          ],
          "question": "What did they observe?",
          "options": [
            "Gravity",
            "A hypothesis",
            "A galaxy",
            "A planet"
          ],
          "correctIndex": 2,
          "explanation": "They observed a distant galaxy."
        }
      },
      {
        "id": "writing",
        "type": "writing",
        "status": "locked",
        "content": {
          "task": "Explain a scientific concept.",
          "botInit": "Can you explain what gravity is?",
          "botReply": "Oh, so it's the force that attracts objects together!"
        }
      },
      {
        "id": "listening",
        "type": "listening",
        "status": "locked",
        "content": {
          "prefix": "The scientist proposed a new ",
          "suffix": " to explain the data.",
          "expected": "hypothesis"
        }
      },
      {
        "id": "speaking",
        "type": "speaking",
        "status": "locked",
        "content": {
          "personA": "What makes quantum physics so difficult?",
          "personB": "Particles can exist in multiple states simultaneously."
        }
      },
      {
        "id": "review",
        "type": "review",
        "status": "locked",
        "content": {
          "question": "What tool is used to see stars?",
          "phrase": "Telescope",
          "options": [
            "Microscope",
            "Telescope",
            "Stethoscope",
            "Periscope"
          ],
          "correctIndex": 1
        }
      }
    ]
  }
];

const initialDictionary = [
  { id: 1, word: "Accomplish", phonetic: "/əˈkɑːmplɪʃ/", definition: "Achieve or complete successfully.", translation: "Выполнять", isLearned: false, isFavorite: true },
  { id: 2, word: "Breathtaking", phonetic: "/ˈbreθteɪkɪŋ/", definition: "Astonishing or awe-inspiring in quality.", translation: "Захватывающий дух", isLearned: false, isFavorite: false },
  { id: 3, word: "Crucial", phonetic: "/ˈkruːʃəl/", definition: "Decisive or critical, especially in the success or failure of something.", translation: "Ключевой / Решающий", isLearned: true, isFavorite: false },
  { id: 4, word: "Determine", phonetic: "/dɪˈtɜːrmɪn/", definition: "Cause something to occur in a particular way.", translation: "Определять", isLearned: false, isFavorite: false },
  { id: 5, word: "Eloquent", phonetic: "/ˈeləkwənt/", definition: "Fluent or persuasive in speaking or writing.", translation: "Красноречивый", isLearned: false, isFavorite: true },
  { id: 6, word: "Fascinate", phonetic: "/ˈfæsɪneɪt/", definition: "Draw irresistibly the attention and interest of.", translation: "Очаровывать", isLearned: false, isFavorite: true },
  { id: 7, word: "Genuine", phonetic: "/ˈdʒenjuɪn/", definition: "Truly what something is said to be; authentic.", translation: "Истинный / Подлинный", isLearned: true, isFavorite: false },
  { id: 8, word: "Hesitate", phonetic: "/ˈhezɪteɪt/", definition: "Pause before saying or doing something.", translation: "Колебаться", isLearned: false, isFavorite: false },
  { id: 9, word: "Inevitable", phonetic: "/ɪnˈevɪtəbəl/", definition: "Certain to happen; unavoidable.", translation: "Неизбежный", isLearned: true, isFavorite: false },
  { id: 10, word: "Justify", phonetic: "/ˈdʒʌstɪfaɪ/", definition: "Show or prove to be right or reasonable.", translation: "Оправдывать", isLearned: false, isFavorite: false },
  { id: 11, word: "Knowledge", phonetic: "/ˈnɑːlɪdʒ/", definition: "Facts, information, and skills acquired through experience.", translation: "Знание", isLearned: false, isFavorite: false },
  { id: 12, word: "Lucid", phonetic: "/ˈluːsɪd/", definition: "Expressed clearly; easy to understand.", translation: "Ясный", isLearned: false, isFavorite: false },
  { id: 13, word: "Maintain", phonetic: "/meɪnˈteɪn/", definition: "Provide with necessities for life or existence.", translation: "Поддерживать", isLearned: false, isFavorite: false },
  { id: 14, word: "Navigate", phonetic: "/ˈnævɪɡeɪt/", definition: "Plan and direct the route or course.", translation: "Управлять / Навигировать", isLearned: true, isFavorite: false },
  { id: 15, word: "Observe", phonetic: "/əbˈzɜːrv/", definition: "Notice or perceive and register it as being significant.", translation: "Наблюдать", isLearned: true, isFavorite: false },
  { id: 16, word: "Persuade", phonetic: "/pərˈsweɪd/", definition: "Cause someone to do something through reasoning or argument.", translation: "Убеждать", isLearned: false, isFavorite: true },
  { id: 17, word: "Quintessential", phonetic: "/ˌkwɪntɪˈsenʃəl/", definition: "Representing the most perfect or typical example of a quality.", translation: "Типичный / Существенный", isLearned: false, isFavorite: false },
  { id: 18, word: "Resilient", phonetic: "/rɪˈzɪliənt/", definition: "Able to withstand or recover quickly from difficult conditions.", translation: "Устойчивый", isLearned: false, isFavorite: false },
  { id: 19, word: "Sustainable", phonetic: "/səˈsteɪnəbəl/", definition: "Able to be maintained at a certain rate or level.", translation: "Жизнеспособный / Устойчивый", isLearned: false, isFavorite: false },
  { id: 20, word: "Tolerate", phonetic: "/ˈtɑːləreɪt/", definition: "Allow the existence, occurrence, or practice of.", translation: "Терпеть", isLearned: false, isFavorite: false },
  { id: 21, word: "Ubiquitous", phonetic: "/juːˈbɪkwɪtəs/", definition: "Present, appearing, or found everywhere.", translation: "Повсеместный", isLearned: false, isFavorite: false },
  { id: 22, word: "Vanish", phonetic: "/ˈvænɪʃ/", definition: "Disappear suddenly and completely.", translation: "Исчезать", isLearned: true, isFavorite: true },
  { id: 23, word: "Wander", phonetic: "/ˈwɑːndər/", definition: "Walk or move in a leisurely, casual, or aimless way.", translation: "Бродить", isLearned: false, isFavorite: true },
  { id: 24, word: "Yield", phonetic: "/jiːld/", definition: "Produce or provide (a natural, agricultural, or industrial product).", translation: "Уступать / Приносить урожай", isLearned: true, isFavorite: false },
  { id: 25, word: "Zealous", phonetic: "/ˈzeləs/", definition: "Showing great energy or enthusiasm in pursuit of a cause or an objective.", translation: "Ревностный / Усердный", isLearned: true, isFavorite: false },
  { id: 26, word: "Hello", phonetic: "/həˈloʊ/", definition: "Used as a greeting or to begin a conversation.", translation: "Привет", isLearned: false, isFavorite: true },
  { id: 27, word: "Restaurant", phonetic: "/ˈrɛstərənt/", definition: "A place where people pay to sit and eat meals.", translation: "Ресторан", isLearned: true, isFavorite: false }
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      points: 1240,
      streak: 7,
      dailyGoal: { current: 2, target: 4 },
      language: "RU",
      lessons: initialLessons,
      dictionary: initialDictionary,

      login: (email, name = "Alex") => set({
        isAuthenticated: true,
        user: { name, email, avatar: name.charAt(0).toUpperCase() }
      }),

      register: (name, email) => set({
        isAuthenticated: true,
        user: { name, email, avatar: name.charAt(0).toUpperCase() },
        points: 0,
        streak: 1,
        dailyGoal: { current: 0, target: 4 },
        lessons: initialLessons
      }),

      logout: () => set({ isAuthenticated: false, user: null }),

      addPoints: (amount) => set((state) => ({ 
        points: state.points + amount,
        dailyGoal: { ...state.dailyGoal, current: Math.min(state.dailyGoal.target, state.dailyGoal.current + 1) }
      })),

      completeLessonStep: (lessonId, stepId) => set((state) => {
        const newLessons = [...state.lessons];
        const lessonIndex = newLessons.findIndex(l => l.id === lessonId);
        
        if (lessonIndex !== -1) {
          const lesson = { ...newLessons[lessonIndex] };
          const stepIndex = lesson.steps.findIndex(s => s.id === stepId);
          
          if (stepIndex !== -1 && lesson.steps[stepIndex].status !== 'completed') {
            const newSteps = [...lesson.steps];
            newSteps[stepIndex] = { ...newSteps[stepIndex], status: 'completed' };
            
            // Unlock next step
            if (stepIndex + 1 < newSteps.length) {
              newSteps[stepIndex + 1] = { ...newSteps[stepIndex + 1], status: 'unlocked' };
            }

            lesson.steps = newSteps;
            lesson.completedSteps = newSteps.filter(s => s.status === 'completed').length;
            lesson.progress = Math.round((lesson.completedSteps / lesson.totalSteps) * 100);
            
            if (lesson.completedSteps === lesson.totalSteps) {
              lesson.status = 'completed';
              // Unlock next lesson
              if (lessonIndex + 1 < newLessons.length) {
                newLessons[lessonIndex + 1].status = 'in-progress';
                if (newLessons[lessonIndex + 1].steps.length > 0) {
                  newLessons[lessonIndex + 1].steps[0].status = 'unlocked';
                }
              }
            } else {
              lesson.status = 'in-progress';
            }

            newLessons[lessonIndex] = lesson;
            
            // Add points for completing a step
            return { 
              lessons: newLessons,
              points: state.points + 20,
              dailyGoal: { ...state.dailyGoal, current: Math.min(state.dailyGoal.target, state.dailyGoal.current + 1) }
            };
          }
        }
        
        return { lessons: newLessons };
      }),

      unlockNextLesson: () => set((state) => {
        const newLessons = [...state.lessons];
        // Find the first locked lesson and unlock it
        const nextLockedIndex = newLessons.findIndex(l => l.status === 'locked');
        if (nextLockedIndex !== -1) {
          newLessons[nextLockedIndex] = { ...newLessons[nextLockedIndex], status: 'in-progress' };
          
          // Unlock the first step of this newly unlocked lesson
          const newlyUnlockedLesson = { ...newLessons[nextLockedIndex] };
          if (newlyUnlockedLesson.steps.length > 0) {
            const newSteps = [...newlyUnlockedLesson.steps];
            newSteps[0] = { ...newSteps[0], status: 'unlocked' };
            newlyUnlockedLesson.steps = newSteps;
          }
          newLessons[nextLockedIndex] = newlyUnlockedLesson;
        }
        return { lessons: newLessons };
      }),

      toggleFavoriteWord: (wordId) => set((state) => ({
        dictionary: state.dictionary.map(word => 
          word.id === wordId ? { ...word, isFavorite: !word.isFavorite } : word
        )
      })),

      setLanguage: (lang) => set({ language: lang })
    }),
    {
      name: "talkflow-storage-v9", // Bumped version to force cache clear
    }
  )
);
