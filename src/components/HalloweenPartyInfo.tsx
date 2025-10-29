import React from 'react';
import { Calendar, Clock, MapPin, Ghost, UtensilsCrossed, Gamepad2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// --- EDIT YOUR PARTY DETAILS HERE ---
const partyDetails = {
  title: "The Haunted Hootenanny",
  subtitle: "A Night of Frights & Fun!",
  date: "October 31st, 2025",
  time: "8:00 PM until the break of dawn",
  location: "Toivolankatu 4, 20810 Turku",
  foodAndDrinks: {
    main: ["Spooky Cocktails & Potions", "Witch's Brew Punch", "Spiderweb Tacos"],
    vegan: ["Graveyard Veggie Platter", "Pumpkin Hummus with Bat Crackers"],
    glutenFree: ["Gluten-Free Goblin Bites", "Cauldron Chili"]
  },
  activities: [
    "Costume Contest (Prizes for Scariest, Funniest, and Most Original!)",
    "DJ Graveyard Shift spinning terrifying tunes",
    "Haunted Photo Booth"
  ],
  rsvp: {
    deadline: "October 25th",
    link: "#"
  }
};
// ------------------------------------

const HalloweenPartyInfo: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-2 sm:p-6 flex flex-col items-center justify-center font-serif">
      <Card className="w-full max-w-3xl bg-gray-800 border-4 border-orange-600 shadow-2xl shadow-orange-900/50">
        <CardHeader className="text-center p-4 sm:p-6 border-b border-orange-600">
          <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-2">
            <Ghost className="w-7 h-7 sm:w-8 sm:h-8 text-purple-400 animate-pulse" />
            <CardTitle className="text-3xl sm:text-5xl font-extrabold text-orange-400 tracking-wider uppercase">
              {partyDetails.title}
            </CardTitle>
            <Ghost className="w-7 h-7 sm:w-8 sm:h-8 text-purple-400 animate-pulse" />
          </div>
          <p className="text-lg sm:text-xl text-gray-300 mt-2">{partyDetails.subtitle}</p>
        </CardHeader>
        <CardContent className="p-4 sm:p-6">
          
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-700 border border-gray-600">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="food">Food & Drinks</TabsTrigger>
              <TabsTrigger value="activities">Activities</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <Calendar className="w-6 h-6 text-red-400" />
                  <p className="font-semibold text-lg">Date</p>
                  <p className="text-orange-300">{partyDetails.date}</p>
                </div>
                <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <Clock className="w-6 h-6 text-red-400" />
                  <p className="font-semibold text-lg">Time</p>
                  <p className="text-orange-300">{partyDetails.time}</p>
                </div>
                <div className="flex flex-col items-center space-y-2 p-4 bg-gray-700 rounded-lg border border-gray-600">
                  <MapPin className="w-6 h-6 text-red-400" />
                  <p className="font-semibold text-lg">Location</p>
                  <p className="text-orange-300">{partyDetails.location}</p>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="food" className="mt-6 text-center">
               <h3 className="text-xl sm:text-2xl font-bold text-purple-400 flex items-center justify-center mb-4">
                <UtensilsCrossed className="w-5 h-5 mr-2" />
                Menu
              </h3>
              <div className="space-y-4 text-gray-300 text-sm sm:text-base">
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-orange-300 mb-2">Main Bites</h4>
                  <ul className="list-none space-y-1">{partyDetails.foodAndDrinks.main.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <Separator className="bg-gray-600 my-4" />
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-orange-300 mb-2">Vegan Options</h4>
                  <ul className="list-none space-y-1">{partyDetails.foodAndDrinks.vegan.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
                <Separator className="bg-gray-600 my-4" />
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-orange-300 mb-2">Gluten-Free Options</h4>
                  <ul className="list-none space-y-1">{partyDetails.foodAndDrinks.glutenFree.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="activities" className="mt-6 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-purple-400 flex items-center justify-center mb-4">
                <Gamepad2 className="w-5 h-5 mr-2" />
                Fun & Games
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300 mx-auto max-w-md text-sm sm:text-base">
                {partyDetails.activities.map(item => <li key={item}>{item}</li>)}
              </ul>
            </TabsContent>
          </Tabs>

          <Separator className="bg-orange-600 my-6" />

          {/* RSVP Section */}
          <div className="text-center space-y-3">
            <p className="text-lg sm:text-xl font-bold text-red-500">Don't be a scaredy-cat!</p>
            <p className="text-base sm:text-lg text-gray-300">RSVP by {partyDetails.rsvp.deadline} to ensure your spot in the crypt.</p>
            <a 
              href={partyDetails.rsvp.link}
              className="inline-block px-6 py-3 mt-4 text-base sm:text-lg font-bold text-white bg-red-700 rounded-full hover:bg-red-800 transition duration-300 transform hover:scale-105 shadow-lg shadow-red-900/50"
            >
              RSVP Now!
            </a>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};

export default HalloweenPartyInfo;