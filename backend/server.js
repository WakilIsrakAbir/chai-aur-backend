import 'dotenv/config'

import express from "express";

const app = express()
const port = process.env.PORT || 4000;

app.get('/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: 'A joke',
      content: 'Why do programmers prefer dark mode? Because light attracts bugs.'
    },
    {
      id: 2,
      title: 'Another joke',
      content: 'How many programmers does it take to change a light bulb? None, that is a hardware problem.'
    },
    {
      id: 3,
      title: 'A third joke',
      content: 'Why did the developer go broke? Because he used up all his cache.'
    },
    {
      id: 4,
      title: 'A fourth joke',
      content: 'What is a programmer\'s favorite hangout place? Foo Bar.'
    },
    {
      id: 5,
      title: 'A fifth joke',
      content: 'Why do Java developers wear glasses? Because they cannot C#.'
    }
  ];
  res.send(jokes);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})