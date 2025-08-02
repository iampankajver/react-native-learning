import React, { useState } from 'react'
import { View } from 'react-native'
import { Slider } from './Slider';
import Animated from 'react-native-reanimated';

export interface Slide {
  color: string
  title: string
  description: string
  picture: _SourceUri
}

const slides: Slide[] = [
  {
    color: "#F2A1AD",
    title: "Dessert Recipes",
    description:
      "Hot or cold, our dessert recipes can turn an average meal into a memorable event",
    picture: require("./assets/1.png"),
  },
  {
    color: "#0090D6",
    title: "Healthy Foods",
    description:
      "Discover healthy recipes that are easy to do with detailed cooking instructions from top chefs",
    picture: require("./assets/5.png"),
  },
  {
    color: "#69C743",
    title: "Easy Meal Ideas",
    description:
      "explore recipes by food type, preparation method, cuisine, country and more",
    picture: require("./assets/4.png"),
  },
  {
    color: "#FB3A4D",
    title: "10000+ Recipes",
    description:
      "Browse thousands of curated recipes from top chefs, each with detailled cooking instructions",
    picture: require("./assets/2.png"),
  },
  {
    color: "#F2AD62",
    title: "Video Tutorials",
    description:
      "Browse our best themed recipes, cooking tips, and how-to food video & photos",
    picture: require("./assets/3.png"),
  },
];



const LiquidSwipe = () => {
  const [index, setIndex] = useState(2)
  const prev = slides[index - 1]
  const next = slides[index + 1]

  return <View style={{ flex: 1 }}>
    <Slider
      prev={prev && <Slider.Swipe slide={prev} />}
      next={next && <Slider.Swipe slide={next} />}
      setIndex={setIndex}
      index={index}
    >
      <Slider.Swipe slide={slides[index]!} />
    </Slider>
  </View>
}

export default LiquidSwipe