import Card from "./card";
import Carroussel from "./Carousel";

const cardData = [
    { id: 1, title: 'Fringe Theatre', description: 'Description for Event 1', img: '/images/MajorEvents/FringeTheatre.png' },
    { id: 2, title: 'Improv', description: 'Description for Event 2', img: '/images/MajorEvents/improv.png' },
    { id: 3, title: 'Monologue', description: 'Description for Event 3', img: '/images/MajorEvents/monologue.png' },
    { id: 4, title: 'Open Mic', description: 'Description for Event 5', img: '/images/MajorEvents/openmic.png' },
    { id: 5, title: 'Stand Up', description: 'Description for Event 7', img: '/images/MajorEvents/StandUpComedy.png' },
  ];

function CardSlider(){      
    return(
        <>
        <div className="">
            <Carroussel
                cards={cardData}
                showArrows={false}
            />
        </div>
        </>
    )
}

export default CardSlider;