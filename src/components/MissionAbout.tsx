// Enhanced by AI on 2025-08-12T11:46:20.239Z
// Section: about
// Category: about

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Target, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  Quote,
  Star,
  TrendingUp,
  Heart,
  Lightbulb
} from "lucide-react"
import Link from "next/link"

export default function Home() {
  const values = [
    {
      icon: Target,
      title: "Client-Focused",
      description: "We put your needs first, tailoring our services to help you achieve your unique business goals."
    },
    {
      icon: Lightbulb,
      title: "Innovative Approach",
      description: "Our team of experts constantly explores new strategies and technologies to deliver cutting-edge solutions."
    },
    {
      icon: Heart,
      title: "Trusted Partnerships",
      description: "We build long-lasting relationships with our clients, working together as an extension of your team."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "With offices worldwide, we're able to support businesses of all sizes, from startups to enterprises."
    }
  ]

  const stats = [
    { value: "2015", label: "Founded", icon: Award },
    { value: "500+", label: "Clients Served", icon: Users },
    { value: "99.9%", label: "Client Satisfaction", icon: TrendingUp },
    { value: "10+", label: "Countries", icon: Globe }
  ]

  const team = [
    {
      name: "John Doe",
      role: "CEO & Co-Founder",
      image: "JD",
      bio: "Seasoned business strategist with 20+ years of experience in the consulting industry."
    },
    {
      name: "Jane Smith",
      role: "COO & Co-Founder",
      image: "JS",
      bio: "Operational expert with a track record of driving growth and efficiency for leading firms."
    },
    {
      name: "Michael Johnson",
      role: "Head of Consulting",
      image: "MJ",
      bio: "Trusted advisor to C-suite executives, specializing in digital transformation and organizational change."
    },
    {
      name: "Emily Chen",
      role: "Director of Analytics",
      image: "EC",
      bio: "Data-driven problem solver, helping clients unlock the power of their information."
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            About Our Firm
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transforming Businesses
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Through Strategic Consulting
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a team of experienced consultants dedicated to helping organizations
            achieve their goals and drive sustainable growth.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2015, our consulting firm was built on the belief that every business
                deserves access to world-class strategic guidance and support.
              </p>
              <p>
                Starting with just a handful of clients, we've grown to become a trusted partner
                for organizations of all sizes, helping them navigate complex challenges and
                unlock new opportunities for growth.
              </p>
              <p>
                Today, we're proud to serve a global client base, with a team of experts
                dedicated to delivering exceptional results and building long-lasting
                relationships.
              </p>
            </div>
            <Button className="group">
              Learn More About Our Firm
              <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative">
            <Card className="border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="size-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                      <Quote className="size-8 text-primary" />
                    </div>
                    <blockquote className="text-lg font-medium max-w-sm">
                      "We believe in the power of strategic consulting to transform businesses and drive sustainable growth."
                    </blockquote>
                    <cite className="text-sm text-muted-foreground">- John Doe, CEO</cite>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index} className="text-center border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="size-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="size-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Core Values</h3>
            <p className="text-muted-foreground">
              The principles that guide our work and shape our relationships with clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold mb-3">{value.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div className="text-center">
          <div className="max-w-2xl mx-auto mb-12">
            <h3 className="text-3xl font-bold mb-4">Meet Our Experts</h3>
            <p className="text-muted-foreground">
              The talented individuals who make up our world-class consulting team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card key={index} className="border-border/50 hover:border-primary/20 transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="size-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {member.image}
                  </div>
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-primary mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/team" passHref>
              <Button variant="outline" className="group">
                View All Team Members
                <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 lg:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-5 text-primary fill-current" />
                ))}
              </div>
              <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-3xl mx-auto">
                "The team at this consulting firm has been an invaluable partner in our digital transformation journey.
                Their expertise and strategic guidance have been instrumental in driving our success."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-secondary-foreground font-bold">
                  JD
                </div>
                <div className="text-left">
                  <div className="font-semibold">Jessica Davis</div>
                  <div className="text-sm text-muted-foreground">CTO, TechStartup Inc.</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}