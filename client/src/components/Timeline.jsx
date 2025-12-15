import React, { useEffect, useRef } from 'react';

const Timeline = () => {
    const containerRef = useRef(null);
    const lineRef = useRef(null);

    const events = [
        {
            year: '2020',
            title: 'Company Founded',
            description: 'The beginning of our journey, establishing our core values and mission.',
        },
        {
            year: '2025',
            title: 'Demo Test',
            description: 'A major milestone in our development, showcasing our latest innovations.',
        },
        {
            year: '2026',
            title: 'Demo Test 2',
            description: 'A major milestone in our development, showcasing our latest innovations.',
        },
        {
            year: '2027',
            title: 'Demo Test 3',
            description: 'A major milestone in our development, showcasing our latest innovations.',
        },
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (containerRef.current && lineRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                const targetY = windowHeight * 0.7;

                let height = targetY - rect.top;

                if (height < 0) height = 0;
                if (height > rect.height) height = rect.height;

                lineRef.current.style.height = `${height}px`;
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="relative container mx-auto px-6 flex flex-col space-y-32 py-12 ">
            {/* Vertical Line Container */}
            <div className="absolute left-8 md:left-40 top-0 bottom-0 w-[2px] bg-slate-200 z-0">
                {/* Filled Line (Trail Effect) */}
                <div
                    ref={lineRef}
                    className="w-full bg-blue-500"
                    style={{ height: '0px' }}
                ></div>
            </div>

            {events.map((event, index) => {
                return (
                    <div key={index} className="relative z-10 flex items-center ml-[26px] md:ml-[153px]">
                        {/* Dot Marker */}
                        <div className="flex-none w-4 h-4 bg-slate-300 rounded-full"></div>

                        {/* Year */}
                        <span className="text-[50px] tracking-wider text-slate-600 leading-none ml-4">{event.year}</span>

                        {/* Content Card - same row with huge horizontal margin */}
                        <div className="ml-24 md:ml-48 w-fit max-w-xl">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{event.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{event.description}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Timeline;
