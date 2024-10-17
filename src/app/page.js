import Hero from './components/hero';
import Aboutus from './components/aboutus';
import EventCards from './components/funevents';
import EventCards2 from './components/MajorEvents';
import Footer from './components/Footer';
import ParticlesComponent from './components/particles';
import Map from './components/Map';

export default function Home() {
  return (
   <>
   {/* <div className='h-screen w-[100%] absolute z-[1]'>
    <ParticlesComponent/>
    </div> */}
    <Hero/>
    <Aboutus/>
    <EventCards2/>
    <EventCards/>
    <Map />
    <Footer/>
   </>
  );
}
