/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// This file contains the pre-formatted vanilla HTML, CSS, and JS code blocks 
// that the user can copy with one click to deploy directly to GitHub Pages.

export const VANILLA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hoor Mahal by Dil - Luxury Beauty Saloon & Bridal Studio</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap" rel="stylesheet">
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        salon: {
                            pink: '#F8E8EE',
                            gold: '#D4AF37',
                            'gold-hover': '#C59F2D',
                            charcoal: '#333333',
                            bg: '#FFF9FB',
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Playfair Display', 'serif'],
                    }
                }
            }
        }
    </script>
    <!-- font-awesome for footer icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">
</head>
<body class="font-sans text-salon-charcoal bg-salon-bg scroll-smooth">

    <!-- Header / Navbar -->
    <header class="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <!-- Branding -->
                <a href="#" class="flex flex-col">
                    <span class="font-display font-semibold text-lg sm:text-2xl tracking-widest text-salon-charcoal">HOOR MAHAL</span>
                    <span class="text-[10px] uppercase tracking-[0.25em] text-salon-gold font-medium -mt-1">by Dil Luxury Salon</span>
                </a>
                
                <!-- Desktop Nav -->
                <nav class="hidden md:flex space-x-8 items-center">
                    <a href="#about" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors">About</a>
                    <a href="#services" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors">Services</a>
                    <a href="#why-choose" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors">Why Us</a>
                    <a href="#gallery" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors">Gallery</a>
                    <a href="#testimonials" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors">Reviews</a>
                    <a href="#contact" class="text-salon-charcoal/80 hover:text-salon-gold font-medium text-sm transition-colors font-medium">Contact</a>
                    <a href="#contact" class="bg-salon-gold hover:bg-salon-gold-hover text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-md">Book Now</a>
                </nav>

                <!-- Mobile Menu Button -->
                <button id="mobile-menu-btn" class="md:hidden text-salon-charcoal hover:text-salon-gold focus:outline-none p-2" aria-label="Toggle Menu">
                    <i class="fa-solid fa-bars text-2xl" id="menu-icon"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobile-menu" class="hidden md:hidden bg-white/98 border-t border-salon-pink px-4 pt-4 pb-6 space-y-4 shadow-lg">
            <a href="#about" class="block text-salon-charcoal hover:text-salon-gold font-medium py-1">About Us</a>
            <a href="#services" class="block text-salon-charcoal hover:text-salon-gold font-medium py-1">Our Services</a>
            <a href="#why-choose" class="block text-salon-charcoal hover:text-salon-gold font-medium py-1">Why Choose Us</a>
            <a href="#gallery" class="block text-salon-charcoal hover:text-salon-gold font-medium py-1">Gallery</a>
            <a href="#testimonials" class="block text-salon-charcoal hover:text-salon-gold font-medium py-1">Testimonials</a>
            <a href="#contact" class="block text-salon-charcoal hover:text-salon-gold font-bold py-1">Book Appointment</a>
            <div class="pt-4 border-t border-salon-pink flex flex-col gap-3">
                <a href="tel:+923091152287" class="flex items-center justify-center gap-2 bg-salon-pink text-salon-charcoal py-2.5 rounded-full text-sm font-semibold">
                    <i class="fa-solid fa-phone"></i> Call Now
                </a>
                <a href="https://wa.me/923091152287" target="_blank" class="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-full text-sm font-semibold shadow-md">
                    <i class="fa-brands fa-whatsapp text-lg"></i> Chat on WhatsApp
                </a>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-salon-pink/40 to-salon-bg">
        <div class="absolute -right-40 -top-40 w-96 h-96 rounded-full bg-salon-pink/50 blur-3xl opacity-65"></div>
        <div class="absolute -left-40 bottom-0 w-96 h-96 rounded-full bg-salon-pink/30 blur-3xl opacity-65"></div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <!-- Hero Left Content -->
                <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
                    <div class="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-salon-pink shadow-xs">
                        <span class="flex text-amber-400">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </span>
                        <span class="text-xs font-semibold text-salon-charcoal/90">4.9 Star Rating (243+ Reviews)</span>
                    </div>

                    <h1 class="font-display text-4xl sm:text-5xl lg:text-6xl text-salon-charcoal leading-tight">
                        Luxury Beauty & <br class="hidden sm:inline">
                        <span class="text-salon-gold font-medium italic">Bridal Services</span> <br class="hidden sm:inline">
                        In Hyderabad
                    </h1>

                    <p class="text-base sm:text-lg text-salon-charcoal/80 max-w-xl mx-auto lg:mx-0">
                        Professional beauty treatments, flawless bridal makeup, elegant hair styling, and premium skin rejuvenation designed to curate your timeless charm.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                        <a href="#contact" class="bg-salon-gold hover:bg-salon-gold-hover text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase transition-all shadow-lg text-center hover:-translate-y-0.5">
                            <i class="fa-solid fa-calendar-check mr-2"></i> Book Appointment
                        </a>
                        <a href="https://wa.me/923091152287" target="_blank" class="bg-white hover:bg-salon-pink text-salon-charcoal border border-salon-pink px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase transition-all shadow-sm text-center flex items-center justify-center gap-2 hover:-translate-y-0.5">
                            <i class="fa-brands fa-whatsapp text-green-500 text-lg"></i> Chat On WhatsApp
                        </a>
                    </div>
                </div>

                <!-- Hero Right Image Collage -->
                <div class="lg:col-span-5 relative mt-8 lg:mt-0">
                    <div class="relative mx-auto max-w-sm sm:max-w-md">
                        <!-- Main Image Frame -->
                        <div class="aspect-4/5 rounded-3xl overflow-hidden border-8 border-white shadow-xl relative z-20">
                            <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200" alt="Beautiful Bridal Glam" class="w-full h-full object-cover">
                        </div>
                        <!-- Decorative Frame behind -->
                        <div class="absolute -inset-4 bg-salon-pink rounded-3xl -z-10 rotate-3 scale-105"></div>
                        <!-- Tiny Accent Badge -->
                        <div class="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg border border-salon-pink z-30 flex items-center gap-3">
                            <div class="w-10 h-10 rounded-full bg-salon-pink flex items-center justify-center text-salon-gold">
                                <i class="fa-solid fa-crown text-lg"></i>
                            </div>
                            <div>
                                <p class="text-xs font-bold text-salon-charcoal">100% Certified</p>
                                <p class="text-[10px] text-salon-charcoal/60">Quality Products</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <!-- Image Side -->
                <div class="relative">
                    <div class="relative rounded-2xl overflow-hidden border-4 border-salon-pink/40 shadow-lg">
                        <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" alt="Hoor Mahal Salon Studio" class="w-full h-[450px] object-cover">
                    </div>
                    <div class="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
                        <img src="https://images.unsplash.com/photo-1620568026546-7786f272a39f?auto=format&fit=crop&q=80&w=600" alt="Detail Work" class="w-full h-full object-cover">
                    </div>
                </div>

                <!-- Text Side -->
                <div class="space-y-6">
                    <div class="space-y-2">
                        <p class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Welcome to Elegance</p>
                        <h2 class="font-display text-3xl sm:text-4xl text-salon-charcoal leading-tight">
                            Hoor Mahal by Dil <br>
                            <span class="text-salon-gold italic">Luxury Beauty Saloon</span>
                        </h2>
                    </div>

                    <p class="text-salon-charcoal/85 leading-relaxed text-base">
                        Nestled in the heart of Latifabad, Hyderabad, Hoor Mahal by Dil is a premier luxury sanctuary for sophisticated ladies who appreciate the finest standards of beauty and hair craft. Under the visionary hands of our master experts, we cultivate beauty that goes beyond the surface.
                    </p>

                    <p class="text-salon-charcoal/80 leading-relaxed text-sm">
                        From classic makeup that highlights your natural radiance to spectacular South Asian Bridal transformations that leave everyone spellbound, our makeup studio is celebrated for its precise execution, hygiene, and top-tier clinical skincare treatments. We believe every woman houses a queen within, and our salon is the palace where she is adorned.
                    </p>

                    <!-- Core highlights -->
                    <div class="grid grid-cols-2 gap-4 pt-2">
                        <div class="flex items-start gap-2">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-square-check"></i></span>
                            <div>
                                <p class="text-xs font-bold">Bridal Specialists</p>
                                <p class="text-[11px] text-salon-charcoal/60">Over years of experience</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-2">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-square-check"></i></span>
                            <div>
                                <p class="text-xs font-bold">Hygiene Paramount</p>
                                <p class="text-[11px] text-salon-charcoal/60">Sanitized tools & space</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-2">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-square-check"></i></span>
                            <div>
                                <p class="text-xs font-bold">Premium Brands Only</p>
                                <p class="text-[11px] text-salon-charcoal/60">MAC, Huda, Kryolan</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-2">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-square-check"></i></span>
                            <div>
                                <p class="text-xs font-bold">Top Google Rated</p>
                                <p class="text-[11px] text-salon-charcoal/60">4.9 Stars - Latifabad</p>
                            </div>
                        </div>
                    </div>

                    <div class="pt-4">
                        <a href="#services" class="inline-flex items-center gap-2 text-salon-gold font-bold hover:text-salon-gold-hover text-sm tracking-wider uppercase transition-all">
                            Explore Services <i class="fa-solid fa-circle-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-20 bg-salon-bg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-12 space-y-2">
                <p class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Luxury Catalog</p>
                <h2 class="font-display text-3xl sm:text-4xl text-salon-charcoal">Our Premium Services</h2>
                <div class="w-16 h-1 bg-salon-gold mx-auto my-3"></div>
                <p class="text-salon-charcoal/65 text-sm">All services are meticulously customized to your skin, hair type, and celebration preferences.</p>
            </div>

            <!-- Categories Tabs -->
            <div class="flex flex-wrap justify-center gap-2 mb-10">
                <button class="service-tab-btn active px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all bg-salon-gold text-white" data-category="all">All Services</button>
                <button class="service-tab-btn px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all bg-white text-salon-charcoal hover:bg-salon-pink" data-category="makeup">Bridal & Party Makeup</button>
                <button class="service-tab-btn px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all bg-white text-salon-charcoal hover:bg-salon-pink" data-category="hair">Hair Styling & Care</button>
                <button class="service-tab-btn px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all bg-white text-salon-charcoal hover:bg-salon-pink" data-category="skin">Skincare & HydraFacial</button>
                <button class="service-tab-btn px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all bg-white text-salon-charcoal hover:bg-salon-pink" data-category="beauty">Grooming & Spa</button>
            </div>

            <!-- Service Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-container">
                <!-- Services will be dynamically injected by JS or hardcoded for GitHub Pages -->
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section id="why-choose" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <!-- Left Details -->
                <div class="lg:col-span-5 space-y-6">
                    <div class="space-y-2">
                        <p class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Uncompromised Quality</p>
                        <h2 class="font-display text-3xl sm:text-4xl text-salon-charcoal leading-tight">Why Ladies Choose Hoor Mahal</h2>
                        <p class="text-salon-charcoal/70 text-sm">We are committed to delivering the ultimate pampering experience in Hyderabad with premium treatments and flawless hospitality.</p>
                    </div>

                    <div class="bg-salon-pink/30 p-6 rounded-2xl border border-salon-pink flex items-center gap-4">
                        <div class="bg-white text-salon-gold w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-md font-bold">4.9</div>
                        <div>
                            <div class="flex text-amber-500 text-xs mb-1">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                            <h4 class="font-bold text-xs text-salon-charcoal">243+ Verified Google Reviews</h4>
                            <p class="text-[11px] text-salon-charcoal/60">Highest rated luxury salon in Latifabad Unit 6</p>
                        </div>
                    </div>
                </div>

                <!-- Right Feature Grid -->
                <div class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <!-- Feature 1 -->
                    <div class="p-6 rounded-2xl border border-salon-pink bg-salon-bg hover:shadow-md transition-all">
                        <div class="w-12 h-12 rounded-full bg-salon-pink flex items-center justify-center text-salon-gold mb-4"><i class="fa-solid fa-wand-magic-sparkles text-xl"></i></div>
                        <h3 class="font-bold text-base mb-2">Beauty Experts</h3>
                        <p class="text-salon-charcoal/70 text-xs leading-relaxed">Our beauty masters stay updated with international bridal transformations and makeup precision techniques.</p>
                    </div>
                    <!-- Feature 2 -->
                    <div class="p-6 rounded-2xl border border-salon-pink bg-salon-bg hover:shadow-md transition-all">
                        <div class="w-12 h-12 rounded-full bg-salon-pink flex items-center justify-center text-salon-gold mb-4"><i class="fa-solid fa-bottle-droplet text-xl"></i></div>
                        <h3 class="font-bold text-base mb-2">Premium Products</h3>
                        <p class="text-salon-charcoal/70 text-xs leading-relaxed">We strictly practice applying original top shelf imports like MAC, Estee Lauder, Huda Beauty & Kryolan on your skin.</p>
                    </div>
                    <!-- Feature 3 -->
                    <div class="p-6 rounded-2xl border border-salon-pink bg-salon-bg hover:shadow-md transition-all">
                        <div class="w-12 h-12 rounded-full bg-salon-pink flex items-center justify-center text-salon-gold mb-4"><i class="fa-solid fa-hand-holding-medical text-xl"></i></div>
                        <h3 class="font-bold text-base mb-2">Hygienic Environment</h3>
                        <p class="text-salon-charcoal/70 text-xs leading-relaxed">Sterilized styling tools, single-use application brushes, and clean organic gowns are mandatory for our treatments.</p>
                    </div>
                    <!-- Feature 4 -->
                    <div class="p-6 rounded-2xl border border-salon-pink bg-salon-bg hover:shadow-md transition-all">
                        <div class="w-12 h-12 rounded-full bg-salon-pink flex items-center justify-center text-salon-gold mb-4"><i class="fa-solid fa-heart text-xl"></i></div>
                        <h3 class="font-bold text-base mb-2">Personal Care</h3>
                        <p class="text-salon-charcoal/70 text-xs leading-relaxed">We evaluate your skin sensitivity and hair texture before starting any chemical or facial treatments for zero complications.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Gallery Section -->
    <section id="gallery" class="py-20 bg-salon-bg">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <p class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Visual Inspiration</p>
                <h2 class="font-display text-3xl sm:text-4xl text-salon-charcoal">Our Elegance Gallery</h2>
                <div class="w-16 h-1 bg-salon-gold mx-auto my-3"></div>
                <p class="text-salon-charcoal/65 text-sm">Real previews of bridal transformations and styling captures taken at our Latifabad salon location.</p>
            </div>

            <!-- Gallery Filter -->
            <div class="flex flex-wrap justify-center gap-2 mb-8">
                <button class="gallery-tab-btn active px-5 py-2.5 rounded-full text-xs uppercase bg-salon-gold text-white font-medium" data-filter="all">All Captures</button>
                <button class="gallery-tab-btn px-5 py-2.5 rounded-full text-xs uppercase bg-white text-salon-charcoal hover:bg-salon-pink font-medium" data-filter="bridal">Bridal</button>
                <button class="gallery-tab-btn px-5 py-2.5 rounded-full text-xs uppercase bg-white text-salon-charcoal hover:bg-salon-pink font-medium" data-filter="makeup">Makeup Glam</button>
                <button class="gallery-tab-btn px-5 py-2.5 rounded-full text-xs uppercase bg-white text-salon-charcoal hover:bg-salon-pink font-medium" data-filter="hair">Hair Creations</button>
                <button class="gallery-tab-btn px-5 py-2.5 rounded-full text-xs uppercase bg-white text-salon-charcoal hover:bg-salon-pink font-medium" data-filter="skin">Skincare & Spa</button>
            </div>

            <!-- Gallery Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-container">
                <!-- Injected via custom gallery system -->
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-2xl mx-auto mb-12 space-y-2">
                <p class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Heartfelt Feedbacks</p>
                <h2 class="font-display text-3xl sm:text-4xl text-salon-charcoal">Reviews From Happy Clients</h2>
                <div class="w-16 h-1 bg-salon-gold mx-auto my-3"></div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- Testimonial 1 -->
                <div class="p-8 rounded-2xl bg-salon-bg border border-salon-pink flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-all duration-300">
                    <span class="absolute -top-4 -left-2 text-salon-pink/40 text-7xl font-serif">“</span>
                    <p class="text-salon-charcoal/85 leading-relaxed text-sm relative z-10 font-light">"I was super nervous about my bridal makeup, but Dil and her team did an absolutely marvelous job! Everyone loved my wedding look. The base did not crease at all and lasted the entire night. 100% recommended for brides!"</p>
                    <div class="flex items-center gap-3 pt-4 border-t border-salon-pink/60">
                        <div class="w-10 h-10 rounded-full bg-salon-pink font-bold flex items-center justify-center text-salon-gold text-xs">SM</div>
                        <div>
                            <h4 class="font-bold text-xs text-salon-charcoal">Sana Malik</h4>
                            <p class="text-[10px] text-salon-charcoal/50">Bridal Client (Dec 2025)</p>
                            <div class="flex text-amber-400 text-[10px] mt-0.5">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Testimonial 2 -->
                <div class="p-8 rounded-2xl bg-salon-bg border border-salon-pink flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-all duration-300">
                    <span class="absolute -top-4 -left-2 text-salon-pink/40 text-7xl font-serif">“</span>
                    <p class="text-salon-charcoal/85 leading-relaxed text-sm relative z-10 font-light">"Hoor Mahal is hands down the most hygienic and high-end salon in Latifabad. Their Hydrafacial is pure bliss, and the staff's behavior is incredibly polite and professional. True 5-star experience every single time."</p>
                    <div class="flex items-center gap-3 pt-4 border-t border-salon-pink/60">
                        <div class="w-10 h-10 rounded-full bg-salon-pink font-bold flex items-center justify-center text-salon-gold text-xs">AS</div>
                        <div>
                            <h4 class="font-bold text-xs text-salon-charcoal">Alizeh Shah</h4>
                            <p class="text-[10px] text-salon-charcoal/50">Regular Customer (Latifabad)</p>
                            <div class="flex text-amber-400 text-[10px] mt-0.5">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Testimonial 3 -->
                <div class="p-8 rounded-2xl bg-salon-bg border border-salon-pink flex flex-col justify-between space-y-6 relative hover:shadow-lg transition-all duration-300">
                    <span class="absolute -top-4 -left-2 text-salon-pink/40 text-7xl font-serif">“</span>
                    <p class="text-salon-charcoal/85 leading-relaxed text-sm relative z-10 font-light">"Booked them for my sister's wedding party makeup. The eye makeup was so detailed and matched my velvet outfit perfectly. Fast hair service and really helpful staff. Booking through WhatsApp was super simple!"</p>
                    <div class="flex items-center gap-3 pt-4 border-t border-salon-pink/60">
                        <div class="w-10 h-10 rounded-full bg-salon-pink font-bold flex items-center justify-center text-salon-gold text-xs">KY</div>
                        <div>
                            <h4 class="font-bold text-xs text-salon-charcoal">Komal Yusuf</h4>
                            <p class="text-[10px] text-salon-charcoal/50">Party Glam Client</p>
                            <div class="flex text-amber-400 text-[10px] mt-0.5">
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- FAQS Accordion -->
    <section class="py-16 bg-salon-bg border-t border-salon-pink/60">
        <div class="max-w-4xl mx-auto px-4 sm:px-6">
            <h3 class="font-display text-2xl sm:text-3xl text-center text-salon-charcoal mb-8">Frequently Asked Questions</h3>
            <div class="space-y-4" id="faq-accordion">
                <!-- Managed by JS -->
            </div>
        </div>
    </section>

    <!-- Contact & Direct Booking Builder -->
    <section id="contact" class="py-20 bg-white border-t border-salon-pink">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-16 item-start">
                
                <!-- Contact info and Location map -->
                <div class="lg:col-span-5 space-y-8">
                    <div class="space-y-3">
                        <span class="text-sm font-semibold tracking-widest text-salon-gold uppercase">Find Your Palace</span>
                        <h2 class="font-display text-3xl text-salon-charcoal">Contact Details</h2>
                        <p class="text-salon-charcoal/70 text-sm">We welcome walk-ins for basic grooming services, but strongly suggest booking an active slot in advance via WhatsApp, phone call or our smart helper form.</p>
                    </div>

                    <div class="space-y-4">
                        <!-- Location item -->
                        <div class="flex items-start gap-3">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-location-dot text-lg"></i></span>
                            <div>
                                <h4 class="font-bold text-sm text-salon-charcoal">Address</h4>
                                <p class="text-xs text-salon-charcoal/80 leading-relaxed mt-0.5">Latifabad Unit 06 Bunglow # 6, near Musarrat Banquet next Ayesha Masjid, Latifabad Unit 6, Hyderabad, Sindh, Pakistan</p>
                            </div>
                        </div>

                        <!-- Phone Item -->
                        <div class="flex items-start gap-3">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-phone text-lg"></i></span>
                            <div>
                                <h4 class="font-bold text-sm text-salon-charcoal">Phone & Call Bookings</h4>
                                <p class="text-xs text-salon-charcoal/80 leading-relaxed mt-0.5">+92 309 1152287</p>
                            </div>
                        </div>

                        <!-- Timings Client -->
                        <div class="flex items-start gap-3">
                            <span class="text-salon-gold mt-1"><i class="fa-solid fa-clock text-lg"></i></span>
                            <div>
                                <h4 class="font-bold text-sm text-salon-charcoal">Opening Schedule</h4>
                                <p class="text-xs text-salon-charcoal/80 leading-relaxed mt-0.5">11:00 AM - 09:00 PM (Monday - Sunday)</p>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-3 pt-3">
                        <a href="tel:+923091152287" class="bg-salon-pink hover:bg-salon-pink/80 text-salon-charcoal flex-1 py-3 px-4 rounded-full font-bold text-sm text-center transition-all flex items-center justify-center gap-2">
                            <i class="fa-solid fa-phone-volume"></i> Call Salon
                        </a>
                        <a href="https://wa.me/923091152287" target="_blank" class="bg-green-500 hover:bg-green-600 text-white flex-1 py-3 px-4 rounded-full font-bold text-sm text-center transition-all shadow-md flex items-center justify-center gap-2">
                            <i class="fa-brands fa-whatsapp text-lg"></i> WhatsApp Direct
                        </a>
                    </div>

                    <!-- Embed Google Map -->
                    <div class="rounded-2xl overflow-hidden border border-salon-pink/60 shadow-lg h-60 relative w-full">
                        <iframe 
                            src="https://maps.google.com/maps?q=Latifabad%20Unit%2006%20Bunglow%206%20Musarrat%20Banquet%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                            class="absolute inset-0 w-full h-full border-0" 
                            allowfullscreen="" 
                            loading="lazy" 
                            referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>

                <!-- Interactive Booking Form -->
                <div class="lg:col-span-7 bg-salon-bg p-8 sm:p-10 rounded-3xl border border-salon-pink relative">
                    <div class="absolute -right-3 -top-3 w-8 h-8 rounded-full bg-salon-gold flex items-center justify-center text-white shadow-md text-xs"><i class="fa-solid fa-sparkles"></i></div>
                    
                    <h3 class="font-display text-2xl text-salon-charcoal mb-2">Generate Instant Booking</h3>
                    <p class="text-xs text-salon-charcoal/70 mb-6">Choose your dream service, schedule, and press dispatch to send pre-formatted details automatically into our WhatsApp chat room!</p>

                    <form id="booking-generator-form" class="space-y-4">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold text-salon-charcoal" for="client-name">Your Full Name</label>
                                <input type="text" id="client-name" required placeholder="Type your name" class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none">
                            </div>

                            <div>
                                <label class="block text-xs font-bold text-salon-charcoal" for="client-phone">Phone Number</label>
                                <input type="tel" id="client-phone" required placeholder="e.g. +92 300 1234567" class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none">
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-salon-charcoal" for="desired-service">Select Makeup or Treatment Service</label>
                            <select id="desired-service" required class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none">
                                <option value="">-- Choose Special Service --</option>
                                <option value="Royal Bridal Makeup & Styling">Royal Bridal Makeup & Styling</option>
                                <option value="Glamorous Party Makeup">Glamorous Party Makeup</option>
                                <option value="Luxury Keratin & Hair Spa">Luxury Keratin & Hair Spa</option>
                                <option value="Signature Cuts & Hair Dressing">Signature Cuts & Hair Dressing</option>
                                <option value="Advanced Hydrafacial Treatment">Advanced Hydrafacial Treatment</option>
                                <option value="Luxury Manicure & Deluxe Pedicure">Luxury Manicure & Deluxe Pedicure</option>
                                <option value="Special Custom Consultation">Special Custom Consultation</option>
                            </select>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-bold text-salon-charcoal" for="ideal-date">Preferred Date</label>
                                <input type="date" id="ideal-date" required class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none">
                            </div>

                            <div>
                                <label class="block text-xs font-bold text-salon-charcoal" for="ideal-time">Preferred Time Slot</label>
                                <select id="ideal-time" required class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none">
                                    <option value="">-- Select Time --</option>
                                    <option value="11:30 AM">11:30 AM - Early Morning</option>
                                    <option value="01:30 PM">01:30 PM - Afternoon</option>
                                    <option value="03:00 PM">03:00 PM - Mid Day</option>
                                    <option value="05:30 PM">05:30 PM - Late Afternoon</option>
                                    <option value="07:30 PM">07:30 PM - Evening</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-salon-charcoal" for="extra-notes">Special Instructions (Skin/Hair notes or questions)</label>
                            <textarea id="extra-notes" rows="3" placeholder="e.g. Skin is sensitive / want to bring custom jewelry" class="mt-1 w-full bg-white border border-salon-pink rounded-xl px-4 py-3 text-xs focus:ring-1 focus:ring-salon-gold focus:outline-none"></textarea>
                        </div>

                        <button type="submit" class="w-full bg-salon-gold hover:bg-salon-gold-hover text-white py-3 px-6 rounded-full font-bold text-xs tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2 mt-4 hover:-translate-y-0.5">
                            <i class="fa-brands fa-whatsapp text-lg"></i> Book Appointment Via WhatsApp
                        </button>
                    </form>
                </div>

            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-salon-charcoal text-white py-12">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <!-- Column 1 -->
                <div class="md:col-span-2 space-y-4">
                    <h4 class="font-display text-2xl tracking-wider text-salon-pink">HOOR MAHAL</h4>
                    <p class="text-xs text-stone-300 leading-relaxed max-w-sm">
                        Experience beauty on a royal scale under specialized Dil Luxury Salon management. Highly trusted bridal specialists, hair clinicians and skincare artists.
                    </p>
                    <!-- Social icons -->
                    <div class="flex items-center gap-4 pt-2">
                        <a href="https://facebook.com" target="_blank" class="w-10 h-10 rounded-full bg-stone-800 hover:bg-salon-gold text-white flex items-center justify-center text-sm transition-all" aria-label="Facebook">
                            <i class="fa-brands fa-facebook-f"></i>
                        </a>
                        <a href="https://instagram.com" target="_blank" class="w-10 h-10 rounded-full bg-stone-800 hover:bg-salon-gold text-white flex items-center justify-center text-sm transition-all" aria-label="Instagram">
                            <i class="fa-brands fa-instagram"></i>
                        </a>
                        <a href="https://wa.me/923091152287" target="_blank" class="w-10 h-10 rounded-full bg-stone-800 hover:bg-salon-gold text-white flex items-center justify-center text-sm transition-all" aria-label="WhatsApp">
                            <i class="fa-brands fa-whatsapp"></i>
                        </a>
                    </div>
                </div>

                <!-- Column 2 -->
                <div class="space-y-4">
                    <h5 class="font-bold text-xs uppercase tracking-wider text-salon-gold">Quick Links</h5>
                    <ul class="space-y-2 text-xs text-stone-300">
                        <li><a href="#about" class="hover:text-salon-gold transition-colors">Our Story</a></li>
                        <li><a href="#services" class="hover:text-salon-gold transition-colors">Beauty Catalog</a></li>
                        <li><a href="#why-choose" class="hover:text-salon-gold transition-colors">Why Hoor Mahal</a></li>
                        <li><a href="#gallery" class="hover:text-salon-gold transition-colors">Salon Captures</a></li>
                        <li><a href="#testimonials" class="hover:text-salon-gold transition-colors">Client Reviews</a></li>
                    </ul>
                </div>

                <!-- Column 3 -->
                <div class="space-y-4">
                    <h5 class="font-bold text-xs uppercase tracking-wider text-salon-gold">Location & Contact</h5>
                    <p class="text-xs text-stone-300 leading-relaxed">
                        Bungalow # 6, near Musarrat Banquet next to Ayesha Masjid, Latifabad Unit 6, Hyderabad, Pakistan
                    </p>
                    <p class="text-xs text-stone-300 font-semibold pt-1">
                        Call us: +92 309 1152287
                    </p>
                </div>
            </div>

            <div class="border-t border-stone-800 mt-10 pt-6 text-center text-xs text-stone-400 flex flex-col sm:flex-row justify-between gap-4">
                <p>&copy; 2026 Hoor Mahal by Dil Luxury Beauty Saloon. All rights reserved.</p>
                <p>Designed with Luxury aesthetic and WhatsApp integration for local businesses in Hyderabad.</p>
            </div>
        </div>
    </footer>

    <!-- Back to Top & Sticky Quick Inquiry Call Action bar (Special Mobile Optimized) -->
    <div class="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <!-- Floating WhatsApp Bubbles -->
        <a href="https://wa.me/923091152287" target="_blank" class="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-105" aria-label="Quick whatsapp">
            <i class="fa-brands fa-whatsapp text-3xl"></i>
        </a>
    </div>

    <!-- Script connection -->
    <script src="script.js"></script>
</body>
</html>`;

export const VANILLA_CSS = `/* style.css */
/* Custom variables matching Hoor Mahal blush pink & gold concept */

:root {
    --salon-pink: #F8E8EE;
    --salon-gold: #D4AF37;
    --salon-gold-hover: #C59F2D;
    --salon-charcoal: #333333;
    --salon-bg: #FFF9FB;
}

/* Custom scrollbar */
::-webkit-scrollbar {
    width: 8px;
}
::-webkit-scrollbar-track {
    background: var(--salon-bg);
}
::-webkit-scrollbar-thumb {
    background: rgba(212, 175, 55, 0.4);
    border-radius: 99px;
}
::-webkit-scrollbar-thumb:hover {
    background: var(--salon-gold);
}

/* Luxury card gold animations */
.service-card {
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.service-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 25px rgba(212, 175, 55, 0.12);
}

/* Image zoom zoom zoom effects */
.zoom-frame:hover img {
    transform: scale(1.06);
}
.zoom-frame img {
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Active buttons and tabs standard style matches */
.service-tab-btn.active {
    background-color: var(--salon-gold) !important;
    color: white !important;
    box-shadow: 0 4px 10px rgba(212, 175, 55, 0.3);
}

.gallery-tab-btn.active {
    background-color: var(--salon-gold) !important;
    color: white !important;
    box-shadow: 0 4px 10px rgba(212, 175, 55, 0.3);
}

/* Page fade-in-up entrance effects on standard vanilla scrolling client */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in-entry {
    animation: fadeInUp 0.8s ease-out forwards;
}`;

export const VANILLA_JS = `// script.js
// Javascript for handling mobile drawers, custom scheduling WhatsApp redirects, accordion trigger actions, and service grids filter.

// 1. SERVICES DATABASE
const SERVICES_DATA = [
  {
    id: "bridal-makeup",
    name: "Royal Bridal Makeup & Styling",
    category: "makeup",
    price: "Premium HD/Airbrush packages",
    duration: "3 - 4 Hours",
    description: "Transform into a majestic queen on your special day. Includes signature HD makeup, jewelry setting, dupatta draping, and luxury hair styling with premium long-lasting international cosmetics.",
    image: "https://images.unsplash.com/photo-1620568026546-7786f272a39f?auto=format&fit=crop&q=80&w=800",
    features: ["Premium HD Makeup & Contour", "Luxury Lash Extensions", "Jewelry & Dupatta Setting", "MAC, Huda, Estée Lauder"]
  },
  {
    id: "party-makeup",
    name: "Glamorous Party Makeup",
    category: "makeup",
    price: "Customized event looks",
    duration: "1.5 Hours",
    description: "Whether it is a mehndi, valima, or special evening ceremony, look stunning with our custom contoured party makeup paired with flawless finish skin base and matching eye jewelry glow.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    features: ["Flawless Matte or Dewy Base", "Custom Soft/Glam Eye Looks", "Lash Application", "Setting Sprays for All-Night Hold"]
  },
  {
    id: "hair-treatments",
    name: "Luxury Keratin & Hair Spa",
    category: "hair",
    price: "Price based on hair length",
    duration: "2 - 3 Hours",
    description: "Say goodbye to frizz. Rejuvenate your tresses with our premier Keratin, protein shots, and deep-conditioning organic hot oil spas that lock in hydration and radiant shine.",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    features: ["Pure Keratin Infusion", "Split-Ends Healing Therapy", "Steam hydration scalp treatment", "Silk-smooth blow dry finish"]
  },
  {
    id: "hair-styling",
    name: "Signature Cuts & Luxury Styling",
    category: "hair",
    price: "Starting from styling cuts & buns",
    duration: "45 Mins - 1.5 Hours",
    description: "Elevate your look with sleek blow-dries, Hollywood curls, intricate bridal updos, messy braids, or a customized layered hair cut to frame your face perfectly.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
    features: ["Layered & Feather Cuts", "Hollywood Curls & Waves", "Traditional High Buns", "Sleek Volume Blow-dry"]
  },
  {
    id: "skincare-facials",
    name: "Advanced Hydrafacial & Whitening",
    category: "skin",
    price: "Exclusive dermatological care",
    duration: "1 - 1.5 Hours",
    description: "Unveil clear glass skin with our multi-step premium hydrafacials, standard herbal facials, customized anti-aging masks, and organic skin brightening fruit treatments.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800",
    features: ["Deep Pore Vacuum Extraction", "Hydrafacial Exfoliation & Serums", "Gold Glowing Peel-Off Mask", "Soothing Icy Herbal Therapy"]
  },
  {
    id: "beauty-wax-threading",
    name: "Luxury Manicure & Deluxe Grooming",
    category: "beauty",
    price: "Hygienic standard package",
    duration: "30 - 60 Mins",
    description: "Enjoy complete pampering with precision eyebrow cataloging and threading, professional botanical waxing (arms & legs), and organic gel manicures and therapeutic pedicures.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
    features: ["Pain-Free Threading", "Soothing Charcoal Waxing", "Relaxing Spa Pedicure with Scrub", "O.P.I Premium Gel Polish"]
  }
];

// 2. GALLERY DATABASE
const GALLERY_DATA = [
  { id: "g1", title: "Signature Royal Bride", category: "bridal", image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800" },
  { id: "g2", title: "Smokey Gold Eyes", category: "makeup", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800" },
  { id: "g3", title: "Golden Highlights & Waves", category: "hair", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" },
  { id: "g4", title: "Glitter Party Glamour", category: "makeup", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800" },
  { id: "g5", title: "Therapeutic Skin Glow", category: "skin", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" },
  { id: "g6", title: "Luxury Bridal Studio Setup", category: "bridal", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" }
];

// 3. FAQS DATABASE
const FAQS_DATA = [
  { question: "Do you require pre-booking for customized bridal makeup sessions?", answer: "Yes, we strongly recommend booking your bridal slot at least 3-4 weeks in advance, especially during the wedding season, so we can schedule pre-bridal skincare routines." },
  { question: "Which makeup brands are used in your signature services?", answer: "We use strictly high-end international professional brands such as Huda Beauty, MAC, Estée Lauder, Anastasia Beverly Hills, Kryolan, and NARS to ensure highly premium, camera-ready and long-lasting looks." },
  { question: "What is your exact location in Latifabad, Hyderabad?", answer: "We are located at Latifabad Unit 06, Bungalow # 6, right near the Musarrat Banquet next to Ayesha Masjid. There is secure parking and visual signage on arrival." },
  { question: "Can I customize my luxury party packages?", answer: "Absolutely! You can combine party makeup, specialized hair styling, skin prep, and nail styling at extremely customized values. Chat with us on WhatsApp for tailored bookings." }
];

document.addEventListener("DOMContentLoaded", () => {
    
    // Dynamic Navbar Scroll Styling
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("shadow-md", "py-2");
            header.classList.remove("shadow-sm");
        } else {
            header.classList.add("shadow-sm");
            header.classList.remove("shadow-md", "py-2");
        }
    });

    // Mobile Navbar Drawer Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const menuIcon = document.getElementById("menu-icon");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
            if (mobileMenu.classList.contains("hidden")) {
                menuIcon.className = "fa-solid fa-bars text-2xl";
            } else {
                menuIcon.className = "fa-solid fa-xmark text-2xl";
            }
        });
    }

    // Close mobile menu on clicking any items
    document.querySelectorAll("#mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            if (mobileMenu) mobileMenu.classList.add("hidden");
            if (menuIcon) menuIcon.className = "fa-solid fa-bars text-2xl";
        });
    });

    // RENDER SERVICES FUNCTION
    const renderServices = (categoryFilter = "all") => {
        const container = document.getElementById("services-container");
        if (!container) return;
        
        container.innerHTML = "";
        const filtered = categoryFilter === "all" ? SERVICES_DATA : SERVICES_DATA.filter(s => s.category === categoryFilter);

        filtered.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card bg-white border border-salon-pink rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300";
            
            const featuresHTML = service.features.map(f => \`
                <li class="flex items-center gap-2 text-xs text-salon-charcoal/80">
                    <span class="text-salon-gold"><i class="fa-solid fa-sparkles text-[10px]"></i></span>
                    <span>\${f}</span>
                </li>
            \`).join("");

            card.innerHTML = \`
                <div class="h-56 overflow-hidden zoom-frame relative">
                    <img src="\${service.image}" alt="\${service.name}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
                    <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-xs text-salon-gold font-bold px-3 py-1 rounded-full text-[10px] tracking-wider uppercase border border-salon-pink shadow-xs">
                        \${service.duration}
                    </div>
                </div>
                <div class="p-6 sm:p-8 space-y-4">
                    <div class="space-y-1">
                        <h3 class="font-display text-xl text-salon-charcoal font-semibold hover:text-salon-gold transition-colors">\${service.name}</h3>
                        <p class="text-[11px] text-salon-gold uppercase tracking-wider font-bold">\${service.price}</p>
                    </div>
                    <p class="text-xs text-salon-charcoal/70 leading-relaxed font-light">\${service.description}</p>
                    <ul class="space-y-1.5 pt-1 border-t border-salon-pink/40">
                        \${featuresHTML}
                    </ul>
                    <button class="w-full mt-2 bg-salon-pink hover:bg-salon-gold hover:text-white text-salon-charcoal font-bold text-xs py-3 rounded-full uppercase tracking-wider transition-all flex items-center justify-center gap-2" onclick="preselectServiceAndScroll('\${service.name}')">
                        Inquire Service <i class="fa-solid fa-chevron-right text-[10px]"></i>
                    </button>
                </div>
            \`;
            container.appendChild(card);
        });
    };

    // Services Filter Tabs Active state
    const serviceTabBtns = document.querySelectorAll(".service-tab-btn");
    serviceTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            serviceTabBtns.forEach(b => b.classList.remove("active", "bg-salon-gold", "text-white"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-category");
            renderServices(category);
        });
    });

    // RENDER GALLERY FUNCTION
    const renderGallery = (filter = "all") => {
        const container = document.getElementById("gallery-container");
        if (!container) return;

        container.innerHTML = "";
        const filtered = filter === "all" ? GALLERY_DATA : GALLERY_DATA.filter(g => g.category === filter);

        filtered.forEach(item => {
            const el = document.createElement("div");
            el.className = "group relative rounded-2xl overflow-hidden aspect-square border border-salon-pink/40 shadow-xs cursor-pointer zoom-frame";
            el.innerHTML = \`
                <img src="\${item.image}" alt="\${item.title}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
                <div class="absolute inset-0 bg-gradient-to-t from-salon-charcoal/90 via-salon-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <span class="text-[9px] uppercase tracking-[0.2em] text-salon-gold font-bold">\${item.category}</span>
                    <h4 class="font-display text-base text-white font-medium mt-1">\${item.title}</h4>
                    <p class="text-[10px] text-white/70 italic mt-0.5">Click to view large</p>
                </div>
            \`;
            el.addEventListener("click", () => triggerLightbox(item.image, item.title, item.category));
            container.appendChild(el);
        });
    };

    // Gallery Filter Tabs Event
    const galleryTabBtns = document.querySelectorAll(".gallery-tab-btn");
    galleryTabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            galleryTabBtns.forEach(b => b.classList.remove("active", "bg-salon-gold", "text-white"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");
            renderGallery(filter);
        });
    });

    // Lightbox visualizer for Gallery
    const triggerLightbox = (src, title, cat) => {
        const lightBox = document.createElement("div");
        lightBox.className = "fixed inset-0 bg-salon-charcoal/95 backdrop-blur-xs z-50 flex flex-col items-center justify-center p-4 transition-all duration-300";
        lightBox.innerHTML = \`
            <div class="absolute top-4 right-4 text-white text-3xl cursor-pointer hover:text-salon-gold p-2" id="close-lightbox">&times;</div>
            <div class="max-w-3xl w-full max-h-[75vh] rounded-xl overflow-hidden shadow-2xl bg-black flex items-center justify-center border border-white/10">
                <img src="\${src}" alt="\${title}" class="max-w-full max-h-[75vh] object-contain" referrerpolicy="no-referrer">
            </div>
            <div class="text-center mt-4">
                <span class="text-xs text-salon-gold uppercase tracking-widest font-black">\${cat}</span>
                <h3 class="text-white font-display text-xl font-medium mt-1">\${title}</h3>
                <p class="text-xs text-stone-300 italic mt-1 pb-4">Hoor Mahal by Dil Gallery Archive</p>
            </div>
        \`;
        document.body.appendChild(lightBox);
        document.body.style.overflow = "hidden"; // disable scroll
        
        const closeBtn = document.getElementById("close-lightbox");
        const shutBox = () => {
            lightBox.classList.add("opacity-0");
            setTimeout(() => {
                lightBox.remove();
                document.body.style.overflow = "";
            }, 200);
        };
        closeBtn.addEventListener("click", shutBox);
        lightBox.addEventListener("click", (e) => {
            if (e.target === lightBox) shutBox();
        });
    };

    // RENDER FAQS ACCORDION
    const renderFaqs = () => {
        const container = document.getElementById("faq-accordion");
        if (!container) return;

        container.innerHTML = "";
        FAQS_DATA.forEach((faq, index) => {
            const item = document.createElement("div");
            item.className = "bg-white border border-salon-pink/60 rounded-2xl overflow-hidden shadow-xs";
            item.innerHTML = \`
                <button class="w-full flex justify-between items-center px-6 py-4.5 font-semibold text-xs sm:text-sm text-salon-charcoal hover:text-salon-gold transition-colors text-left focus:outline-none" data-index="\${index}">
                    <span>\${faq.question}</span>
                    <span class="text-salon-gold font-bold transition-transform duration-200" id="chevron-\${index}">&plus;</span>
                </button>
                <div class="px-6 pb-4.5 text-xs text-salon-charcoal/70 leading-relaxed font-light hidden" id="answer-\${index}">
                    \${faq.answer}
                </div>
            \`;
            
            const btn = item.querySelector("button");
            btn.addEventListener("click", () => {
                const ans = document.getElementById('answer-' + index);
                const chev = document.getElementById('chevron-' + index);
                const isHidden = ans ? ans.classList.contains("hidden") : false;
                
                // Collapse all first
                FAQS_DATA.forEach((f, idx) => {
                    const otherAns = document.getElementById('answer-' + idx);
                    const otherChev = document.getElementById('chevron-' + idx);
                    if (idx !== index) {
                        if (otherAns) otherAns.classList.add("hidden");
                        if (otherChev) {
                            otherChev.innerHTML = "&plus;";
                            otherChev.className = "text-salon-gold font-bold transition-transform duration-200";
                        }
                    }
                });

                if (isHidden) {
                    ans.classList.remove("hidden");
                    chev.innerHTML = "&minus;";
                    chev.className = "text-salon-gold font-bold transition-transform duration-200 rotate-180";
                } else {
                    ans.classList.add("hidden");
                    chev.innerHTML = "&plus;";
                    chev.className = "text-salon-gold font-bold transition-transform duration-300";
                }
            });
            container.appendChild(item);
        });
    };

    // WhatsApp dynamic Booking Inquiry Submitter
    const form = document.getElementById("booking-generator-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("client-name").value.trim();
            const phone = document.getElementById("client-phone").value.trim();
            const service = document.getElementById("desired-service").value;
            const date = document.getElementById("ideal-date").value;
            const time = document.getElementById("ideal-time").value;
            const notes = document.getElementById("extra-notes").value.trim();

            if (!name || !phone || !service || !date || !time) {
                alert("Please fill in all required inputs first!");
                return;
            }

            // High converting premium customized message
            const textMsg = 
\`Assalam-o-Alaikum Hoor Mahal! 🌸
I would like to instantly inquire/book a luxury salon slot.

👑 **Service Requested:** \${service}
👤 **Client Name:** \${name}
📱 **Contact No:** \${phone}
📅 **Preferred Date:** \${date}
⏰ **Selected Slot:** \${time}
📝 **Custom Notes:** \${notes ? notes : "None"}\`;

            const encodedMsg = encodeURIComponent(textMsg);
            const waUrl = \`https://wa.me/923091152287?text=\${encodedMsg}\`;
            
            // Create nice modal loading feedback
            const feedback = document.createElement("div");
            feedback.className = "fixed inset-0 bg-white/90 backdrop-blur-xs z-50 flex flex-col items-center justify-center p-4";
            feedback.innerHTML = \`
                <div class="bg-white p-8 rounded-3xl border border-salon-pink shadow-2xl max-w-sm text-center space-y-4">
                    <div class="w-16 h-16 bg-salon-pink text-salon-gold text-2xl mx-auto rounded-full flex items-center justify-center animate-bounce">
                        <i class="fa-solid fa-sparkles"></i>
                    </div>
                    <h3 class="font-display text-xl text-salon-charcoal font-semibold">Generating WhatsApp Message</h3>
                    <p class="text-xs text-salon-charcoal/70">Connecting with master beauty artist Dil directly. Please secure your mobile connection!</p>
                    <div class="h-1 bg-salon-pink w-full rounded-full overflow-hidden">
                        <div class="bg-salon-gold h-full w-2/3 rounded-full animate-pulse"></div>
                    </div>
                </div>
            \`;
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
                window.open(waUrl, "_blank");
            }, 1200);
        });
    }

    // Run Initial renders
    renderServices();
    renderGallery();
    renderFaqs();
});

// Let service inquire button preselect the dropdown list
window.preselectServiceAndScroll = (serviceName) => {
    const selector = document.getElementById("desired-service");
    const contactSec = document.getElementById("contact");
    
    if (selector) {
        // Try finding closest match or direct equal
        let matched = false;
        for (let i = 0; i < selector.options.length; i++) {
            if (selector.options[i].value.includes(serviceName) || serviceName.includes(selector.options[i].value)) {
                selector.selectedIndex = i;
                matched = true;
                break;
            }
        }
        if (!matched) {
            selector.value = "Special Custom Consultation";
        }
    }

    if (contactSec) {
        contactSec.scrollIntoView({ behavior: "smooth" });
    }
};
`;
