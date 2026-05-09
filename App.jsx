import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [selectedDay, setSelectedDay] = useState(null);

  const letters = {
    1: `
Good morning beautiful ❤️

Today Start your South Africa adventure, and i just want you
to enyou every single moment. Take pitcures, laugh loudlyexplore every moment.
And let your self feel happy and free.

The aquarium, the illutions, the little breakfast moments... i know you'll make even ordinary things look magical.
I wish i could see your face when you discover new places today.

Travel safely, eat well and rember there's someone thinking about you every minute.

And please... dont forget to send me lots of smile pictures. 

Have a best first day.💌
    `,

    2: `
Day 2 🌸

Baby bird.
Today is going to be one of those unforgettable days. Table Mountain, beautiful views, fancy dinner,
dress up... honstly it already sounds like a movie.

I hope when you stand up there looking over cape town, you pause for a second and realize
how amaizing life can be. You deserve moments like this.

And tonight when you dress up for dinner, just know im somewhere imagining how stunning you look and 
probably little jealousof South Africa.

Enjoy every second. Besafe. Danceif you want to dance. Smile alot.

I'm proud of you taking this  trip and making memories. ❤️
    `,

    3: `
Hey gorgeous ✨

Today looks dangerous... wine tasting AND clubbing? South Africa is trying to steal you haha.

I hope today is full of laughter, good wine, beautiful views and unforgettable memories with your friends.
Relax, enjoy yourself and dont stress about anything back here.

Just one request:
Dont let wine make you forget me missing you here.

And if you end up dancing tonight, dance enough for both of us.

Stay safe, drink water too, and enjoy your beautiful adventure.

❤️
    `,

    4: `
Day 4 💕

Hey pretty girl
Today is your "do whatever" day, so i kinda already know the chaos is coming ...
especially at the mall.

I hope you buy cute things, spoil yourself little and enjoy every moment. You work hard and deserve nice experiences.

And that sunset cruise ?
Yeah... that one hurts me a little because that should have been me standing next to you watching the sunset.

But still, I hope the sky looks beautiful, the water feels calm, and for a moment everything feels perfect.

Takes lots of pictures today. I want to see all outfits, views and little moments that made you happy.

You deserve happynes like this. 😘
    `,

    5: `
Final Day 🌍❤️

Last day already... it feels like your trip went by so fast.

I hope today ends your south africa adventure perfectly. Adrenaline at the dunes, laughter with your friendsgetting dressed up for 
the final dinner and making thoses last unforgettable memories together.

But more than anything , I hope this trip reminded you how beautiful life can be when you allow
yourself to enjoy it fully.

I know your probably tired by now, but I also know you look beautiful every single day of this trip.

And selfishly... I'm happy beacuse it means your coming back soon.

Travel safely, take care of yourself and enjoy your final night to the fullest.
I will be waiting to hear every story, every funny moment and every little detail.

Missing you so much

Nakupenda 💌
    `,
  };

  return (
    <div className="container">
      <h1>Letters For My Beloved ❤️</h1>
      <p className="subtitle">
        One letter for each day of your trip ✈️
      </p>

      <div className="button-grid">
        {[1, 2, 3, 4, 5].map((day) => (
          <button
            key={day}
            className={`day-button ${
              selectedDay === day ? "active" : ""
            }`}
            onClick={() => setSelectedDay(day)}
          >
            Day {day}
          </button>
        ))}
      </div>

      {selectedDay && (
        <div className="letter-card">
          <h2>Letter for Day {selectedDay}</h2>
          <p>{letters[selectedDay]}</p>
        </div>
      )}
    </div>
  );
}