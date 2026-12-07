import React from 'react'
import Hero from '../HeroSection/Hero'
import Explore from '../Explore/Explore'
import Image from '../Explore/ImageSection/Image'
import Iconns from '../Iconss/Iconns'
import Destination from '../Destination/Destination'
import Traveller from '../Traveller/Traveller'

function HomeComponents() {
  return (
    <div>
        <Hero/>
        <Explore/>
        <Iconns/>
        <Destination/>
        <Traveller/>
    </div>
  )
}

export default HomeComponents