import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Award, 
  Globe, 
  Target, 
  Heart,
  BookOpen,
  TrendingUp,
  CheckCircle,
  Star,
  Linkedin,
  Twitter
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      bio: "Former Google engineer with 15+ years in education technology.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=300&h=300&fit=crop",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Dr. Michael Chen",
      role: "Head of Curriculum",
      bio: "PhD in Computer Science, published author and industry expert.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Emma Rodriguez",
      role: "VP of Student Success",
      bio: "Passionate educator dedicated to student achievement and growth.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "David Kim",
      role: "Lead Instructor",
      bio: "Full-stack developer with expertise in modern web technologies.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      linkedin: "#",
      twitter: "#",
    },
  ];

  const milestones = [
    { year: "2018", title: "Company Founded", description: "Started with a vision to democratize education" },
    { year: "2019", title: "First 1,000 Students", description: "Reached our first major milestone" },
    { year: "2020", title: "Global Expansion", description: "Expanded to serve students worldwide" },
    { year: "2021", title: "50+ Courses", description: "Launched comprehensive course catalog" },
    { year: "2022", title: "Industry Partnerships", description: "Partnered with leading tech companies" },
    { year: "2024", title: "10,000+ Graduates", description: "Celebrating successful career transformations" },
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from course content to student support."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Student-First",
      description: "Every decision we make is guided by what's best for our students' learning journey."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Accessibility",
      description: "Quality education should be accessible to everyone, regardless of background or location."
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Innovation",
      description: "We continuously innovate to provide the most effective learning experience possible."
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge className="bg-primary/10 text-primary border-primary/20">
            About EduLearn
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
            Empowering Learners Worldwide
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We're on a mission to make quality education accessible to everyone. 
            Since 2018, we've helped thousands of students transform their careers 
            through expert-led online courses.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center p-6 rounded-lg bg-gradient-card">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-muted-foreground">Students Worldwide</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-gradient-card">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Expert Courses</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-gradient-card">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">95%</div>
            <div className="text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-gradient-card">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Globe className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-muted-foreground">Countries Served</div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div className="space-y-4">
              <Badge className="bg-accent/10 text-accent border-accent/20">Our Mission</Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Democratizing Quality Education
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to make high-quality, career-focused education accessible to learners 
                around the world. We believe that everyone deserves the opportunity to learn new skills, 
                advance their careers, and achieve their professional goals, regardless of their background 
                or geographic location.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Industry-relevant curriculum</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Expert instructor network</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Flexible learning options</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-muted-foreground">Career support and guidance</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-primary/20">Our Vision</Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Transforming Lives Through Learning
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We envision a world where quality education is not a privilege but a fundamental right. 
                Our platform serves as a bridge between ambition and achievement, connecting learners 
                with the knowledge and skills they need to succeed in an ever-evolving digital economy.
              </p>
            </div>
            <div className="p-6 bg-gradient-subtle rounded-lg border">
              <div className="text-2xl font-bold text-primary mb-2">"Education is the key to unlock opportunities"</div>
              <div className="text-muted-foreground">- Sarah Johnson, CEO & Founder</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-accent/10 text-accent border-accent/20">Our Values</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              What Drives Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our core values guide every decision we make and every interaction we have with our students.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-card transition-all duration-300">
                <CardContent className="p-0 space-y-4">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto text-primary-foreground">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-primary/10 text-primary border-primary/20">Our Journey</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Milestones & Achievements
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((milestone, index) => (
              <Card key={index} className="p-6 hover:shadow-card transition-all duration-300">
                <CardContent className="p-0 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                      <span className="text-primary-foreground font-bold">{milestone.year}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{milestone.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <div className="text-center space-y-4 mb-12">
            <Badge className="bg-accent/10 text-accent border-accent/20">Our Team</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Meet Our Leadership
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team combines decades of experience in education, technology, and business 
              to create the best learning experience possible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden hover:shadow-card transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                      <p className="text-muted-foreground text-sm">{member.bio}</p>
                    </div>
                    <div className="flex justify-center space-x-3">
                      <Button variant="ghost" size="sm" className="p-2">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-2">
                        <Twitter className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-hero rounded-2xl p-12 space-y-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
            Join Our Learning Community
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Ready to start your learning journey? Join thousands of students who have 
            transformed their careers with EduLearn.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground shadow-glow">
                Get Started Free
              </Button>
            </Link>
            <Link to="/courses">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                Browse Courses
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;