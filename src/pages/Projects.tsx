import Card from "@/components/Card/Card";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const Projects = () => {
  return (
    <div>
      <div id="projects_page_container">
        <Card isLeft isRow isCenter>
          <div className="flex-grow">
            <a href="https://platybooks.com" target="_blank">
              <h2 className="heading">Platybooks</h2>
            </a>
            <p>
              Platybooks (formerly Invoiceer) is a multi-tenant invoicing and sales CRM built for South African businesses — quotes and invoices with PDF templates, saved clients, hosted payment links via Paystack, and automations that email documents,
              schedule sends, and chase overdue accounts on their own. It’s my centre-piece project: React, TypeScript and Tailwind on the front end, Supabase (Postgres, RLS, Edge Functions) on the back, plus a companion mobile app.
            </p>
          </div>
          <div className="center flex-shrink">
            <Carousel>
              <CarouselContent>
                <CarouselItem>
                  <img src="/platybooks.png" />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </Card>
        <Card isRow isCenter>
          <div className="flex-grow">
            <a href="https://mateq.ai" target="_blank">
              <h2 className="heading">mateq.ai</h2>
            </a>
            <p>
              mateq.ai is a performance-marketing platform that analyses Google and Meta ad data, pinpoints where budget is being wasted, and turns that into concrete, reversible optimisations with every change traceable. I worked as a developer on the
              project.
            </p>
          </div>
          <div className="center flex-shrink">
            <Carousel>
              <CarouselContent>
                <CarouselItem>
                  <img src="/mateq.png" />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </Card>
        <Card isLeft isRow isCenter>
          <div className="flex-grow">
            <h2 className="heading">ZapRead (Shelved)</h2>
            <p>
              ZapRead is an AI-powered reading practice tool that helps you improve your comprehension with interactive challenges. Whether you’re reading academic texts, programming docs, or general content, ZapRead turns reading into an active,
              skill-building experience — personalized, trackable, and fun.
            </p>
          </div>
          <div className="center flex-shrink">
            <Carousel>
              <CarouselContent>
                <CarouselItem>
                  <img src="/zap1.png" />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </Card>
        <Card isRow isCenter>
          <div className="flex-grow">
            <h2 className="heading">Recipe Rush (Team Lead)</h2>
            <p>
              Recipe Rush is a full-stack recipe book app built by my students, featuring login/authentication, voice commands, text-to-speech, advanced search and sort, a shopping cart, favorites, and full PWA support. As team lead and mentor, I
              guided them through the entire development process — from planning and feature design to debugging and deployment — helping them grow their skills while bringing the project to life.
            </p>
          </div>
          <div className="center flex-shrink">
            <Carousel>
              <CarouselContent>
                <CarouselItem>
                  <img src="/recipe.png" />
                </CarouselItem>
              </CarouselContent>
            </Carousel>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Projects;
