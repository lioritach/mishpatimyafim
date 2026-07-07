import Logo from "@/components/Logo";
import QuotePreview from "@/components/QuotePreview";
import PrimaryButton from "@/components/PrimaryButton";


export default function Home() {

  return (

    <main
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      bg-linear-to-b
      from-[#FAF8F6]
      to-[#F5EAF0]
      "
    >

      <section
        className="
        flex
        flex-col
        items-center
        text-center
        "
      >

        <Logo />

        <h2
          className="
          mt-10
          text-4xl
          md:text-5xl
          font-bold
          leading-tight
          "
        >
          המילים הנכונות
          <br/>
          לרגעים שאתה מרגיש
        </h2>


        <p
          className="
          mt-5
          max-w-md
          text-lg
          text-neutral-600
          "
        >
          צרו משפט מרגש,
          עצבו אותו בצורה אישית
          ושמרו אותו לרגעים החשובים.
        </p>


        <div className="mt-10">
          <QuotePreview />
        </div>

   


        <PrimaryButton />

      </section>

    </main>
  );
}