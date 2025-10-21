
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Star, MessageSquare, CheckCircle, Percent } from "lucide-react";
import { reviews } from "@/lib/data";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, PaginationEllipsis } from "@/components/ui/pagination";
import { ResponseEditor } from "@/components/reviews/ResponseEditor";
import { ReviewDetails } from "@/components/reviews/ReviewDetails";

const stats = [
    { name: 'Positive Reviews', value: '67%', icon: <Percent className="w-5 h-5 text-green-500" /> },
    { name: 'Average Rating', value: '3.7', footer: 'out of 5', icon: <Star className="w-5 h-5 text-yellow-500" /> },
    { name: 'Total Reviews', value: '209', footer: 'reviews', icon: <MessageSquare className="w-5 h-5 text-blue-500" /> },
    { name: 'Response Rate', value: '0%', footer: 'responded', icon: <CheckCircle className="w-5 h-5 text-gray-500" /> },
]

export default function ReviewsPage() {
    const selectedReview = reviews[0]; // For demonstration purposes

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold font-headline">Reviews & Feedback</h1>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <Tabs defaultValue="all">
                    <TabsList>
                        <TabsTrigger value="all">All (209)</TabsTrigger>
                        <TabsTrigger value="positive">Positive (141)</TabsTrigger>
                        <TabsTrigger value="negative">Negative (54)</TabsTrigger>
                        <TabsTrigger value="neutral">Neutral (10)</TabsTrigger>
                        <TabsTrigger value="mixed">Mixed (4)</TabsTrigger>
                    </TabsList>
                </Tabs>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search reviews..." className="pl-10 w-full md:w-[200px] lg:w-[300px]" />
                    </div>
                     <Select>
                        <SelectTrigger className="w-full md:w-auto">
                            <SelectValue placeholder="All Branches" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Branches</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <Card key={stat.name}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium">{stat.name}</CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            {stat.footer && <p className="text-xs text-muted-foreground">{stat.footer}</p>}
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <div className="flex items-center justify-between text-sm">
                        <p className="text-muted-foreground">Showing 1 to 10 of 209 reviews</p>
                        <div className="flex items-center gap-2">
                            <span>Show:</span>
                            <Select defaultValue="10">
                                <SelectTrigger className="w-[70px]">
                                    <SelectValue placeholder="10" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="10">10</SelectItem>
                                    <SelectItem value="20">20</SelectItem>
                                    <SelectItem value="50">50</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        {reviews.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>

                     <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                            <PaginationPrevious href="#" />
                            </PaginationItem>
                            <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                            <PaginationLink href="#" isActive>
                                2
                            </PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                            <PaginationEllipsis />
                            </PaginationItem>
                            <PaginationItem>
                            <PaginationLink href="#">21</PaginationLink>
                            </PaginationItem>
                            <PaginationItem>
                            <PaginationNext href="#" />
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
                <aside className="lg:col-span-1 flex flex-col gap-6">
                    <ResponseEditor />
                    <ReviewDetails review={selectedReview} />
                </aside>
            </div>

        </div>
    )
}
