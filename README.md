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


## Clarification:

### Farming:
1. Select a plot by clicking on it. An info panel will pop up
2. Read the objective!
3. If the objective is apply soil, select a dirt from your inventory, or you can buy a new one which automatically gets added to your inventory. You can tell if it's a dirt by opening up the inventory details and looking in the top right. 
4. Now to apply soil on that plot, firstly make sure that plot is selected(so you previously clicked on it and the panel is open). After making sure it's open click once to select place in the job bar at the bottom of the screen, and then click once more to do the job. So basically 2 clicks. I understand that this is a glitchy system, but for my job handling logic to work and my job doing logic to work, I did it this way.
5. Once the soil is placed, make sure that plot is still selected(there should be an outline around the plot & the panel should be open). After doing so click till from the bottom menu to select it, and then click it again to do it. This will till the soil.
6. Once the soil is tilled, find a seed from your inventory. If there are non that means that they've expired and you'll need to buy one. Reload the tab if you've run out of money and have nothing left. Select a seed from your inventory, and then select the plot you've been working on. Note that if you pick a different plot, you'll need to start steps 1-5 from scratch again. So assuming you're on the same plot and it's selected, click on plant in the job bar to select that job. Then click plant again. 
7. Now you're done farming! However, you need to keep an eye on your crops otherwise they'll dehyrdate and wither, so I'd recommend keeping that panel open so you can see the full cycle on one crop. If you'd actually like to play the game, just repeat the steps above for the other plots, and good luck.
8. Now assuming that you were waiting and watering the crop, your crop will have matured into an adult crop. After it says that the growth is an adult, simply click the harvest tool to select it and click it again to harvest it. However, if the crop has withered, then you have to use the clear job to clear it. In this case, you'd click clear once to select it, and then clear again to clear it.

### Jobs
The job bar is located at the bottom of the screen and it's the one with all the buttons. 
Your inventory is not your job bar. The inventory can be opened w/ a dropdown, and to do a job, you have to click once to select it and once to do it(unless already selected, but click it twice if you've clicked anything at all on the game page(which you'll likely have done)).

### Really Abridged version
- Click on a plot to open it's menu
- Read the objective to know what job you need to do:
    General Order is:
    0. Open inventory, select the item which you need for the step and keep it open.
    1. Place dirt
    2. Till said dirt
    3. Plant seed
    4. Water said seed when the condition says dehydrated. You can also water when the state is normal, but since this is to clarify, just keep watering when the condition says dehydrated. You can ignore the soil moisture(that's a game mechanic that's not fully implemented with what I wanted to do)
    5. If you successfully keep the plant alive, it's growth will say adult. When it says adult, double click the harvest tool to select & harvest the crop. It will now be in your inventory and you can sell it with a button.
    6. Sometimes, you might fail(especially if you're growing multiple crops). In this case, simply click the plot with the withered crop, click the clear tool to select it, and then click it again to clear the tile.
- Click twice to do jobs
- I've verified that this works again. I know the system is complicated, but it does work!

If you follow these steps you'll be able to farm!
Again I know the system is complicated but thanks for reading all this! Have fun farming! 