import React from 'react';

const About = () => {
    return (
        <div>
            <div className="bg-base-100 py-12">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#235f7b] mb-3">
                            About ESAB BUBT Unit Face
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Empowering Engineering Students Towards Innovation and Excellence
                        </p>
                    </div>

                    {/* Intro Section */}
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h3 className="text-2xl font-semibold mb-4">Who We Are</h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            ESAB (Engineering Students Association of Bangladesh) BUBT Unit Face is
                            an engineering student-based society at Bangladesh University of Business and Technology (BUBT).
                            We work across all branches of engineering, bringing together creative
                            minds who share a passion for innovation, teamwork, and technology.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Over the years, ESAB BUBT Unit Face has built a strong track record in
                            diverse engineering fields including Robotics, IT, Mars Rover
                            Development, and various Innovation Projects. Our goal is to provide
                            students with the platform and mentorship they need to turn their ideas
                            into impactful solutions.
                        </p>
                    </div>

                    {/* Infographic: 4 Work Areas */}
                    <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {/* Robotics */}
                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <div className="text-primary text-5xl mb-3">🤖</div>
                            <h4 className="font-bold text-lg mb-2">Robotics</h4>
                            <p className="text-gray-600 text-sm">
                                Developing intelligent robots and automation systems that
                                participate in national competitions and research.
                            </p>
                        </div>

                        {/* IT */}
                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <div className="text-primary text-5xl mb-3">💻</div>
                            <h4 className="font-bold text-lg mb-2">Information Technology</h4>
                            <p className="text-gray-600 text-sm">
                                Building software, apps, and IoT systems that solve real-world
                                engineering and social problems.
                            </p>
                        </div>

                        {/* Mars Rover */}
                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <div className="text-primary text-5xl mb-3">🚀</div>
                            <h4 className="font-bold text-lg mb-2">Mars Rover</h4>
                            <p className="text-gray-600 text-sm">
                                Designing and assembling high-performance rover prototypes for
                                international-level competitions and research missions.
                            </p>
                        </div>

                        {/* Innovation */}
                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <div className="text-primary text-5xl mb-3">💡</div>
                            <h4 className="font-bold text-lg mb-2">Innovation</h4>
                            <p className="text-gray-600 text-sm">
                                Encouraging creative engineering solutions through workshops,
                                hackathons, and interdisciplinary collaboration.
                            </p>
                        </div>
                    </div>

                    {/* Mission & Vision */}
                    <div className="mt-16 grid md:grid-cols-2 gap-10">
                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-3 text-primary">Our Mission</h3>
                            <p className="text-gray-600">
                                To inspire, educate, and empower engineering students to develop
                                technical expertise, leadership skills, and an innovative mindset that
                                contributes to the growth of Bangladesh and beyond.
                            </p>
                        </div>

                        <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-3 text-primary">Our Vision</h3>
                            <p className="text-gray-600">
                                To become the leading student-driven engineering community in Bangladesh,
                                fostering research, innovation, and collaboration across all engineering disciplines.
                            </p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default About;