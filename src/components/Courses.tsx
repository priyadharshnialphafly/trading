import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import technicalAnalysisImage from "@/assets/course-technical-analysis.jpg";
import optionsImage from "@/assets/course-options.jpg";
import portfolioImage from "@/assets/course-portfolio.jpg";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Technical Analysis Mastery",
      description: "Learn to read charts, identify patterns, and make data-driven trading decisions using advanced technical indicators.",
      image: technicalAnalysisImage,
      progress: 0,
      duration: "8 weeks",
      level: "Intermediate",
      students: "12.5k"
    },
    {
      id: 2,
      title: "Options Trading Strategies", 
      description: "Master the art of options trading with comprehensive strategies for income generation and risk management.",
      image: optionsImage,
      progress: 0,
      duration: "10 weeks",
      level: "Advanced",
      students: "8.2k"
    },
    {
      id: 3,
      title: "Portfolio Management",
      description: "Build and manage diversified portfolios using modern portfolio theory and risk assessment techniques.",
      image: portfolioImage,
      progress: 0,
      duration: "6 weeks",
      level: "Beginner",
      students: "15.3k"
    }
  ];

  return (
    <section id="courses" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Core <span className="bg-gradient-primary bg-clip-text text-transparent">Curriculum</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive trading education designed by industry experts to transform you into a confident trader
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card 
              key={course.id} 
              className="trading-card p-0 overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {course.level}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {course.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {course.description}
                </p>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground">Progress</span>
                    <span className="text-xs text-muted-foreground">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    {course.students} students
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  >
                    View Course
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            View All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Courses;