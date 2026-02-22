import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Profile = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>
        <p className="text-muted-foreground">Manage your profile...</p>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
