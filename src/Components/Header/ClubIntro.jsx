import React from "react";

const ClubIntro = () => {
    return (
        <div className="bg-base-100 py-16">
            <div className="max-w-6xl mx-auto px-4 md:px-8">
                
                {/* Heading */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#235f7b]">
                        Welcome to ESAB BUBT Unit Face
                    </h2>
                    <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                        A dynamic community empowering engineering students
                        through innovation, teamwork, and real-world projects.
                    </p>
                </div>

                {/* Short Intro */}
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <p className="text-gray-600 leading-relaxed">
                        We are a student-driven engineering society at Bangladesh University of 
                        Business and Technology (BUBT). Our members collaborate across multiple 
                        engineering fields — including Robotics, IT, Mars Rover research, 
                        and innovative project development — to build skills, leadership, 
                        and creative solutions that make an impact.
                    </p>
                </div>

                {/* 4 Fields Section */}
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    
                    <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                        <div className="text-primary text-5xl mb-2">🤖</div>
                        <h4 className="font-semibold text-lg">Robotics</h4>
                        <p className="text-gray-600 text-sm mt-1">
                            Intelligent robot design & national competitions.
                        </p>
                    </div>

                    <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                        <div className="text-primary text-5xl mb-2">💻</div>
                        <h4 className="font-semibold text-lg">IT & Software</h4>
                        <p className="text-gray-600 text-sm mt-1">
                            Apps, web systems, and IoT development.
                        </p>
                    </div>

                    <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                        <div className="text-primary text-5xl mb-2">🚀</div>
                        <h4 className="font-semibold text-lg">Mars Rover</h4>
                        <p className="text-gray-600 text-sm mt-1">
                            Rover engineering for global competitions.
                        </p>
                    </div>

                    <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                        <div className="text-primary text-5xl mb-2">💡</div>
                        <h4 className="font-semibold text-lg">Innovation</h4>
                        <p className="text-gray-600 text-sm mt-1">
                            Creative engineering & interdisciplinary projects.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ClubIntro;
