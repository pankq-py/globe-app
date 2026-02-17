'use client';
import { useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';

const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });

export default function GlobeComponent() {
  const globeEl = useRef();

  const countries = [
    { lat: 28.6139, lng: 77.2090, name: 'India (Delhi)', color: 'rgb(255, 165, 0)' },
    { lat: 40.7128, lng: -74.0060, name: 'USA (NYC)', color: 'rgb(0, 0, 255)' },
    { lat: -33.8688, lng: 151.2093, name: 'Australia (Sydney)', color: 'rgb(0, 128, 0)' },
  ];

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }
  }, []);

  const handlePointClick = (point) => {
    globeEl.current.pointOfView({ lat: point.lat, lng: point.lng + 10, altitude: 2.5 }, 1000);
  };

  const createLocationIcon = (point) => {
    const el = document.createElement('div');
    el.style.width = '20px';
    el.style.height = '30px';
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'pointer';
    el.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="30">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 7 10 13 10 13s10-6 10-13c0-5.52-4.48-10-10-10zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" 
              fill="${point.color}" 
              filter="drop-shadow(0 0 2px rgba(0,0,0,0.5))"/>
      </svg>
    `;
    el.addEventListener('click', () => handlePointClick(point));
    el.title = point.name;
    return el;
  };

  return (
    <div className="w-full max-w-4xl h-[600px]">
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        backgroundColor="rgba(0,0,0,0)"
        showAtmosphere={true}
        htmlElementsData={countries}
        htmlLat="lat"
        htmlLng="lng"
        htmlElement={createLocationIcon}
        width={600}
        height={600}
      />
      <p className="mt-4 text-center">Click a location pin to rotate the globe!</p>
    </div>
  );
}
