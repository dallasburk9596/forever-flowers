import Carousel from 'react-bootstrap/Carousel';
import { useState } from 'react'
import Image from 'react-bootstrap/Image'
import leavesAndFlowers from './CarouselImages/leavesAndFlowers.jpg';
import framedFlowers from './CarouselImages/framedFlowers.jpg';
import frameFloral from './CarouselImages/frameFloral.jpg';
import moreFrames from './CarouselImages/moreFrames.jpg';
import prettyFlowerSet from './CarouselImages/prettyFlowerSet.jpg';
import scrapbook from './CarouselImages/scrapbook.jpg';
import youAreMagic from './CarouselImages/youAreMagic.jpg';
import faintFlower from './CarouselImages/faintFlower.jpg';
import flowerBook from './CarouselImages/flowerBook.jpg';
import flowerFrame from './CarouselImages/flowerFrame.jpg';
import './carousel.css'



function Carousels() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <div className='carousel d-flex justify-content-center'>
    <Carousel className='carou-item' activeIndex={index} onSelect={handleSelect}>
      <Carousel.Item >
      <img
          className="d-block w-100"
          src={leavesAndFlowers}
        />
      </Carousel.Item>
      <Carousel.Item >
      <img
          className="d-block w-100"
          src={framedFlowers}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={frameFloral}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={flowerFrame}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={moreFrames}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={prettyFlowerSet}
        />
      </Carousel.Item>
      <Carousel.Item >
      <img
          className="d-block w-100"
          src={scrapbook}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={youAreMagic}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={flowerBook}
        />
      </Carousel.Item>
      <Carousel.Item>
      <img
          className="d-block w-100"
          src={faintFlower}
        />
      </Carousel.Item>
    </Carousel>
      
    </div>
  )
}

export default Carousels
