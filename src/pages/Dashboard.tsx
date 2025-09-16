import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Award, 
  Clock,
  TrendingUp,
  Calendar,
  Download,
  Settings,
  LogOut,
  Play,
  CheckCircle,
  Star,
  CreditCard,
  FileText,
  Bell,
  User,
  ChevronRight,
  BarChart3,
  Lock
} from "lucide-react";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock user data
  const userData = {
    name: "John Doe",
    email: "john.doe@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    joinDate: "March 2024",
    totalCourses: 5,
    completedCourses: 2,
    certificatesEarned: 2,
    totalWatchTime: "45.5 hours"
  };

  const enrolledCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      progress: 75,
      totalLessons: 48,
      completedLessons: 36,
      nextLesson: "Advanced React Hooks",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop",
      status: "In Progress"
    },
    {
      id: 2,
      title: "Data Science & Analytics",
      instructor: "Dr. Michael Chen",
      progress: 100,
      totalLessons: 32,
      completedLessons: 32,
      nextLesson: "Course Completed",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
      status: "Completed"
    },
    {
      id: 3,
      title: "Digital Marketing Mastery",
      instructor: "Emma Rodriguez",
      progress: 45,
      totalLessons: 24,
      completedLessons: 11,
      nextLesson: "Social Media Strategy",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
      status: "In Progress"
    },
  ];

  const recentGrades = [
    { course: "Web Development", assignment: "Final Project", grade: "A+", date: "2024-01-15" },
    { course: "Data Science", assignment: "Machine Learning Quiz", grade: "A", date: "2024-01-10" },
    { course: "Digital Marketing", assignment: "Campaign Analysis", grade: "B+", date: "2024-01-08" },
  ];

  const certificates = [
    { course: "Web Development Fundamentals", issueDate: "2024-01-20", certificateId: "WD-2024-001" },
    { course: "Data Science Basics", issueDate: "2024-01-15", certificateId: "DS-2024-003" },
  ];

  const upcomingDeadlines = [
    { course: "Web Development", task: "Portfolio Project", dueDate: "2024-02-01", priority: "high" },
    { course: "Digital Marketing", task: "Case Study Report", dueDate: "2024-02-05", priority: "medium" },
  ];

  return (
    <div className="min-h-screen py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div className="space-y-2">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
              Welcome back, {userData.name.split(' ')[0]}! 👋
            </h1>
            <p className="text-muted-foreground">
              Continue your learning journey and track your progress
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Enrolled Courses</p>
                  <p className="text-2xl font-bold text-primary">{userData.totalCourses}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Completed</p>
                  <p className="text-2xl font-bold text-accent">{userData.completedCourses}</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Certificates</p>
                  <p className="text-2xl font-bold text-primary">{userData.certificatesEarned}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Study Time</p>
                  <p className="text-2xl font-bold text-accent">{userData.totalWatchTime}</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Continue Learning */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Play className="w-5 h-5" />
                    <span>Continue Learning</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {enrolledCourses.filter(course => course.status === "In Progress").map((course) => (
                    <div key={course.id} className="flex items-center space-x-4 p-4 bg-gradient-subtle rounded-lg border">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 space-y-2">
                        <h4 className="font-semibold text-foreground">{course.title}</h4>
                        <p className="text-sm text-muted-foreground">Next: {course.nextLesson}</p>
                        <Progress value={course.progress} className="w-full" />
                        <p className="text-xs text-muted-foreground">{course.progress}% completed</p>
                      </div>
                      <Button size="sm" className="bg-gradient-primary">
                        Continue
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Upcoming Deadlines */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="w-5 h-5" />
                    <span>Upcoming Deadlines</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-subtle rounded-lg border">
                      <div className="space-y-1">
                        <h4 className="font-semibold text-foreground">{deadline.task}</h4>
                        <p className="text-sm text-muted-foreground">{deadline.course}</p>
                        <p className="text-xs text-muted-foreground">Due: {deadline.dueDate}</p>
                      </div>
                      <Badge 
                        variant={deadline.priority === "high" ? "destructive" : "default"}
                        className={deadline.priority === "high" ? "" : "bg-accent/20 text-accent"}
                      >
                        {deadline.priority}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-subtle rounded-lg">
                    <CheckCircle className="w-8 h-8 text-accent" />
                    <div>
                      <p className="font-medium text-foreground">Completed "Advanced React Patterns"</p>
                      <p className="text-sm text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gradient-subtle rounded-lg">
                    <Award className="w-8 h-8 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">Earned certificate in Data Science</p>
                      <p className="text-sm text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="grid gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="hover:shadow-card transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                      <img 
                        src={course.image} 
                        alt={course.title}
                        className="w-full lg:w-48 h-32 rounded-lg object-cover"
                      />
                      <div className="flex-1 space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl font-semibold text-foreground">{course.title}</h3>
                            <Badge 
                              className={course.status === "Completed" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"}
                            >
                              {course.status}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">by {course.instructor}</p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Progress</span>
                            <span className="text-sm font-medium">{course.completedLessons}/{course.totalLessons} lessons</span>
                          </div>
                          <Progress value={course.progress} className="w-full" />
                          <p className="text-xs text-muted-foreground">{course.progress}% completed</p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground">
                            Next: <span className="font-medium text-foreground">{course.nextLesson}</span>
                          </p>
                          <Button className="bg-gradient-primary">
                            {course.status === "Completed" ? "Review" : "Continue"}
                            <ChevronRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Grades Tab */}
          <TabsContent value="grades" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Academic Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentGrades.map((grade, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gradient-subtle rounded-lg border">
                      <div className="space-y-1">
                        <h4 className="font-semibold text-foreground">{grade.assignment}</h4>
                        <p className="text-sm text-muted-foreground">{grade.course}</p>
                        <p className="text-xs text-muted-foreground">{grade.date}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{grade.grade}</div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-accent fill-current" />
                          <span className="text-sm text-muted-foreground">Excellent</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5" />
                  <span>My Certificates</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {certificates.map((cert, index) => (
                    <div key={index} className="p-6 bg-gradient-card border rounded-lg space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                          <Award className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-semibold text-foreground">{cert.course}</h4>
                          <p className="text-sm text-muted-foreground">Issued: {cert.issueDate}</p>
                          <p className="text-xs text-muted-foreground">ID: {cert.certificateId}</p>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full">
                        <Download className="w-4 h-4 mr-2" />
                        Download Certificate
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CreditCard className="w-5 h-5" />
                  <span>Payment History & Tuition</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-gradient-hero rounded-lg text-primary-foreground">
                  <h3 className="text-xl font-semibold mb-2">Payment Integration Required</h3>
                  <p className="text-primary-foreground/90 mb-4">
                    To enable tuition payments and manage your billing, you'll need to connect 
                    your Lovable project to Supabase for secure payment processing.
                  </p>
                  <Button className="bg-accent hover:bg-accent-light text-accent-foreground">
                    Set Up Payments
                  </Button>
                </div>
                
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 bg-gradient-subtle rounded-lg border">
                    <div>
                      <p className="font-medium text-foreground">Web Development Course</p>
                      <p className="text-sm text-muted-foreground">Paid on Jan 15, 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">$99.00</p>
                      <Badge className="bg-accent/20 text-accent">Paid</Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-gradient-subtle rounded-lg border">
                    <div>
                      <p className="font-medium text-foreground">Data Science Course</p>
                      <p className="text-sm text-muted-foreground">Paid on Jan 10, 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">$149.00</p>
                      <Badge className="bg-accent/20 text-accent">Paid</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center space-y-4">
                      <Avatar className="w-24 h-24 mx-auto">
                        <AvatarImage src={userData.avatar} alt={userData.name} />
                        <AvatarFallback>{userData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{userData.name}</h3>
                        <p className="text-muted-foreground">{userData.email}</p>
                        <p className="text-sm text-muted-foreground">Joined {userData.joinDate}</p>
                      </div>
                    </div>
                    <Button className="w-full" variant="outline">
                      <User className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </CardContent>
                </Card>
              </div>
              
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Account Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <Button variant="outline" className="w-full justify-start" size="lg">
                        <Settings className="w-5 h-5 mr-3" />
                        Account Preferences
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="lg">
                        <Bell className="w-5 h-5 mr-3" />
                        Notification Settings
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="lg">
                        <FileText className="w-5 h-5 mr-3" />
                        Download Transcript
                      </Button>
                      <Button variant="outline" className="w-full justify-start" size="lg">
                        <Lock className="w-5 h-5 mr-3" />
                        Change Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;