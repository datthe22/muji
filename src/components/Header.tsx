import { ShoppingBag, Menu, User } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { useState } from "react";
import { SignIn } from "./SignIn";
import { UserMenu } from "./UserMenu";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onLogoClick: () => void;
  isSignedIn: boolean;
  userEmail: string;
  onSignInSuccess: (email: string) => void;
  onSignOut: () => void;
  onDashboardClick: () => void;
}

const categories = [
  { id: "all", label: "All Products" },
  { id: "furniture", label: "Furniture" },
  { id: "home", label: "Home" },
  { id: "stationery", label: "Stationery" },
  { id: "clothing", label: "Clothing" },
  { id: "kitchen", label: "Kitchen" },
];

export function Header({
  cartCount,
  onCartClick,
  selectedCategory,
  onCategoryChange,
  onLogoClick,
  isSignedIn,
  userEmail,
  onSignInSuccess,
  onSignOut,
  onDashboardClick,
}: HeaderProps) {
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  return (
    <>
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <motion.button
              onClick={onLogoClick}
              className="text-neutral-800 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <h1>MUJI</h1>
            </motion.button>
            <nav className="hidden md:flex gap-6 bg-[rgba(0,0,0,0)] p-[0px]">
              {categories.map((category, index) => (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`text-sm transition-colors relative ${
                    selectedCategory === category.id
                      ? "text-neutral-800"
                      : "text-neutral-500 hover:text-neutral-800"
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                  }}
                  whileHover={{ y: -2 }}
                >
                  {category.label}
                  {selectedCategory === category.id && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-neutral-800"
                      layoutId="underline"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {isSignedIn ? (
              <UserMenu 
                userEmail={userEmail} 
                onDashboardClick={onDashboardClick}
                onSignOut={onSignOut}
              />
            ) : (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSignInOpen(true)}
                  className="relative"
                >
                  <User className="size-5" />
                </Button>
              </motion.div>
            )}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={onCartClick}
                className="relative"
              >
                <ShoppingBag className="size-5" />
                {cartCount > 0 && (
                  <motion.span
                    className="absolute -top-1 -right-1 bg-neutral-800 text-white text-xs rounded-full size-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={cartCount}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 15,
                    }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </Button>
            </motion.div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
            >
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
    <SignIn 
      isOpen={isSignInOpen} 
      onClose={() => setIsSignInOpen(false)} 
      onSignInSuccess={(email) => {
        onSignInSuccess(email);
        setIsSignInOpen(false);
      }}
    />
    </>
  );
}