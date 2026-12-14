# NTPC Mock Test

RRB NTPC Graduate CBT-1 ke 600 practice questions ki free web app.
PYQ pattern par based: current affairs, history, polity, geography,
science, computer, maths aur reasoning.

## Features
- 6 sets, har set me 100 questions
- Mock Mode: 60 minute timer, negative marking (1/3)
- Practice Mode: turant sahi-galat feedback
- Full Mock: sabhi subjects se random 100 questions
- Galat questions apne aap save hote hain revision ke liye
- Best score phone/browser me save rehta hai

## Questions update karna
Saare questions `questions.json` me hain. Naya question jodne ke liye
usi file me set ke andar ek entry badhao:

```json
{"q": "Sawal?", "options": ["A", "B", "C", "D"], "answer": 0, "topic": "खेल"}
```

`answer` sahi option ka number hai (0 = pehla). File GitHub par
update hote hi website apne aap update ho jati hai (GitHub Pages).
