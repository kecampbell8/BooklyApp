import { CalendarCheck2 } from "lucide-react";
import Image from "next/image";
import {RegisterLink, LoginLink} from "@kinde-oss/kinde-auth-nextjs/components";

export default function Home() {
  return (
    <div className="relative">
      <section className="w-full">
        <div className="relative hero-content text-center mx-4 lg:mx-[15%] py-20">
          <div className="max-w-lg">
            <h1 className="text-3xl md:text-7xl flex justify-center items-center">
              <div className="bg-secondary p-1 mr-1 rounded-md text-white">
                <CalendarCheck2 className="w-8 h-8 md:w-16 md:h-16" />
              </div>
              <span>
                Book<span>Ly</span>
              </span>
            </h1>
            <h2 className="py-4 md:py-6 text-xl md:text-4xl font-semibold">
              Gérer la réservation de vos{" "}
              <span className="text-secondary">salles de réunion</span>{" "}
              simplement.
            </h2>

            <ul className="steps steps-vertical lg:steps-horizontal">
              <li className="step step-secondary text-sm">
                <div className="badge">Creer un compte</div>
              </li>
              <li className="step step-secondary text-sm">
                <div className="badge">Réservez votre compte</div>
              </li>
              <li className="step step-secondary text-sm">
                <div className="badge">Gérez vos réservations</div>
              </li>
            </ul>

            <div className="mt-6 flex justify-center">
              <LoginLink className="btn btn-secondary rounded-md">Se connecter</LoginLink>
              <RegisterLink className="btn btn-secondary btn-outline ml-4 rounded-md">S'inscrire</RegisterLink>
            </div>
          </div>
        </div>
      </section>

      <div className="flex justify-center items-center">
        <div className="p-5 md:p-0">
          <div
            className="relative rounded-x1 bg-gray-900/5 p-2 ring-1 ring-gray-900/10 lg:rounded-2xl lg:p-4 w-full
          md:w-[1200px] md:h-[990px]"
          >
            <Image
              src="/img.png"
              alt="Aperçu de l'app"
              width={1600}
              height={500}
              quality={100}
              className="rounded-md shadow-2xl ring-1 ring-gray-900/10 object-cover filter contra saturate-100 w-full h-full"
            />
          </div>
        </div>
      </div>

      <footer className="text-center items-center bg-base-200 text-base-content mt-20 py-5 px-10">
        <h1>BookLy | BitCode &copy; 2025 - Tous droits réservé</h1>
      </footer>
    </div>
  );
}
