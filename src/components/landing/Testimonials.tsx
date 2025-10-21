import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    name: 'Sarah L.',
    role: 'Long-time Member',
    text: "Fitness Hub has completely changed my perspective on fitness. The trainers are incredible and the community is so welcoming. I've never felt stronger or more confident!",
    imageId: 'testimonial-1',
  },
  {
    name: 'Michael B.',
    role: 'New Member',
    text: "Joining was the best decision I've made for my health. The facilities are top-notch, and the variety of classes keeps me motivated. Highly recommend!",
    imageId: 'testimonial-2',
  },
  {
    name: 'Jessica P.',
    role: 'Yoga Enthusiast',
    text: "The yoga classes here are second to none. The instructors are so knowledgeable and create such a peaceful, rejuvenating atmosphere. It's my favorite part of the week.",
    imageId: 'testimonial-3',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">What Our Members Say</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Hear from real members about their transformative experiences at Fitness Hub.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
          {testimonials.map((testimonial, i) => {
            const image = PlaceHolderImages.find(p => p.id === testimonial.imageId);
            return (
              <Card key={i} className="flex flex-col">
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">"{testimonial.text}"</p>
                </CardContent>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
