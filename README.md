# TerraHarvest
TerraHarvest is a farming game built w/ React w/ TypeScript. 
Just like Terra, you have to plants crops, except this is much more involved.
I'm sorry that there are some bugs because I really had to rush towards the end :(.
Anyways, hope you enjoy!
Link: https://scripting-java.github.io/TerraHarvest

## What You Start With
This section is to detail what you start with but to figure out what to do with them, read the section below!
- $100 Cash
- 13 plots
- A bunch of dirt and inventory
- This is so tester(but mainly me) can test without needing to stick around for the whole game, but please play it!


## How To Farm(Play)
The controls are W,A,S,D to move around.
You can press shift to sprint.
Movement doesn't do much until wayou have a massive farm, but walking around your own land is always nice.
To farm, you have to first have a dirt(just like terra)
Then you have to till said dirt.
Then you have to plant the crop(just like terra)
Water it(just like terra, but kind of like real life too!)
And then, monitor it until it grows.

## Jobs
To clarify the above section, you do a job by using the bottom menu.
You select a plot, select a job, then click the job again.
So in other words, pick a plot that you CAN do the job on(please)
then double click the job you want to do.
To see whether you can do the job, click to open the info panel, and then click again to close it!


Unlike terra, you can't shut these crops up after you code for an hour.
Instead, you have to keep a constant eye on them by watering them or doing whatever else they require. 
To view what a plot needs, just click on it.
Your end goal is to make money.
Now go back to playing! Stuff is spoiling in your inventory!

## Features(Basically the above but more formalized):
- Farming: Place soil, till plots, plant seeds, water crops, and harvest. Clear withered crops too because they take up land.
- Multiple crops: There are multiple crops in the game. Full list: Lettuce,Rice,Potato,Radish,Carrot,Brocolli
- They sell for different amounts(wow)
- But you get a random seed so you can't really control it

### Spoiling System:
This one is rather important
- Seeds detoriate and expire after 2 minutes(you won't get them back)
- Crops can become dehydrated at which point after some time they'll wither and you'll lose them
- Soil decreases in quality with each use so keep an eye on that.
- This is a summary of what detoriates, but if you're not careful, even more things can change under you. So stay organized!

- Apart from that:
- There's a crop growth system w/ lots of soil states
- For example rice likes very hydrated conditions, but carrots are fine with it being drier(actually prefer it according to google)
### Economy: 
Purchase dirt & plots & seeds to grow your farm
Sell harvested crops to get more money.
Plots expand the toal amount of space you have
Dirt, you place to be able to plant on something
And seeds are what you plant(wow!!!)


### Running it Locally
#### However, it's probably better to play the web version on github pages! See Link Above!

So to run this thing, you can run it locally w/ a bunch of this stuff:

1. clone the repo @ 
git clone https://github.com/Scripting-Java/TerraHarvest.git
(or download the file from github that works too)

2. Go into the directory and run npm install
(Only if you don't work w/ Typescript which is a lot of ppl)

3. npm run dev
(This gives you a url which you can go to to play)

### An Extra Section 
So I made this project cuz I wanted to make a farming game! 
I like the way this turned out for such a short time!
And uhh, I like making games!

### What I did for the hours I couldn't devlog
So I had to finish the game on Monday because I couldn't finish it on sunday. I know that time goes untracked, but here's what I did:
- Started by fixing some watering & growth behavior(I was really sleepy sunday night)
- Fixed the fixes because I actually made stuff worse
- Worked on the selling system(used data I already have and just changed player's cash value)
- Worked on production & more selling
- Made a really simple drawing for the player
- Worked on the overall styling of the game
