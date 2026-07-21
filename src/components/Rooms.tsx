import { useState } from "react";
import "./Rooms.css";

interface Room {
  id: string;
  name: string;
  tagline: string;
  price: number;
  size: string;
  occupancy: string;
  bed: string;
  image: string;
  description: string;
  amenities: string[];
}

const ROOMS: Room[] = [
  {
    id: "deluxe-garden",
    name: "Deluxe Garden Room",
    tagline: "Calm views, understated luxury",
    price: 4899,
    size: "320 sq ft",
    occupancy: "2 Adults",
    bed: "1 King Bed",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    description:
      "A warm, light-filled room overlooking the garden courtyard. Finished in soft ivory tones with burgundy accents, designed for guests who want quiet comfort without compromise.",
    amenities: [
      "Free High-Speed WiFi",
      "Garden View",
      "Complimentary Breakfast",
      "Air Conditioning",
      "Mini Bar",
      "24/7 Room Service",
    ],
  },
  {
    id: "premier-suite",
    name: "Premier Suite",
    tagline: "Space to unwind, styled to impress",
    price: 8299,
    size: "540 sq ft",
    occupancy: "2 Adults, 1 Child",
    bed: "1 King Bed + Sofa",
    image:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    description:
      "A generous suite with a separate seating area, tailored for longer stays and business travellers who need room to work and rest without feeling boxed in.",
    amenities: [
      "Free High-Speed WiFi",
      "City View",
      "Complimentary Breakfast",
      "Work Desk",
      "Premium Mini Bar",
      "Priority Room Service",
      "Bathtub",
    ],
  },
  {
    id: "royal-heritage",
    name: "Royal Heritage Room",
    tagline: "Our signature stay, fully appointed",
    price: 12499,
    size: "720 sq ft",
    occupancy: "3 Adults",
    bed: "1 King Bed + Extra Bed",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    description:
      "The most elevated room in the house — heritage-inspired interiors, a private lounge nook, and dedicated butler service for guests who expect nothing less than the best.",
    amenities: [
      "Free High-Speed WiFi",
      "Panoramic View",
      "Complimentary Breakfast & Dinner",
      "Private Butler Service",
      "Jacuzzi",
      "Late Checkout",
      "Airport Pickup",
    ],
  },
  {
    id: "family-comfort",
    name: "Family Comfort Room",
    tagline: "Built for togetherness",
    price: 6599,
    size: "460 sq ft",
    occupancy: "2 Adults, 2 Children",
    bed: "2 Queen Beds",
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    description:
      "Thoughtfully laid out for families, with two queen beds, extra storage, and a soothing colour palette that keeps things relaxed for guests of every age.",
    amenities: [
      "Free High-Speed WiFi",
      "Garden View",
      "Complimentary Breakfast",
      "Kids Welcome Kit",
      "Air Conditioning",
      "24/7 Room Service",
    ],
  },
];

function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    checkIn: "",
    checkOut: "",
    guests: "1",
  });

  const closeAll = () => {
    setSelectedRoom(null);
    setShowBooking(false);
    setConfirmed(false);
    setForm({ name: "", email: "", checkIn: "", checkOut: "", guests: "1" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <section className="rooms" id="rooms">
      <div className="rooms__header">
        <p className="rooms__eyebrow">Accommodation</p>
        <h2 className="rooms__title">Rooms &amp; Suites</h2>
        <p className="rooms__subtitle">
          Every room reflects the same promise — comfort, quiet luxury, and
          attention to detail.
        </p>
      </div>

      <div className="rooms__grid">
        {ROOMS.map((room) => (
          <button
            key={room.id}
            className="room-card"
            onClick={() => setSelectedRoom(room)}
          >
            <div className="room-card__image-wrap">
              <img src={room.image} alt={room.name} loading="lazy" />
              <span className="room-card__price">
                ₹{room.price.toLocaleString("en-IN")}
                <span>/night</span>
              </span>
            </div>
            <div className="room-card__body">
              <h3>{room.name}</h3>
              <p>{room.tagline}</p>
              <span className="room-card__link">View Details →</span>
            </div>
          </button>
        ))}
      </div>

      {selectedRoom && !showBooking && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={closeAll} aria-label="Close">
              ×
            </button>
            <img
              src={selectedRoom.image}
              alt={selectedRoom.name}
              className="modal__image"
            />
            <div className="modal__content">
              <h3>{selectedRoom.name}</h3>
              <p className="modal__tagline">{selectedRoom.tagline}</p>

              <div className="modal__meta">
                <span>{selectedRoom.size}</span>
                <span>{selectedRoom.occupancy}</span>
                <span>{selectedRoom.bed}</span>
              </div>

              <p className="modal__description">{selectedRoom.description}</p>

              <ul className="modal__amenities">
                {selectedRoom.amenities.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>

              <div className="modal__footer">
                <div className="modal__price">
                  <span className="modal__price-value">
                    ₹{selectedRoom.price.toLocaleString("en-IN")}
                  </span>
                  <span className="modal__price-label">per night + taxes</span>
                </div>
                <button
                  className="btn btn--primary"
                  onClick={() => setShowBooking(true)}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedRoom && showBooking && (
        <div className="modal-overlay" onClick={closeAll}>
          <div className="modal modal--booking" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={closeAll} aria-label="Close">
              ×
            </button>

            {!confirmed ? (
              <>
                <h3>Book {selectedRoom.name}</h3>
                <p className="modal__tagline">
                  ₹{selectedRoom.price.toLocaleString("en-IN")} / night — fill in your details
                </p>
                <form className="booking-form" onSubmit={handleSubmit}>
                  <label>
                    Full Name
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label>
                    Email
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </label>
                  <div className="booking-form__row">
                    <label>
                      Check-In
                      <input
                        type="date"
                        required
                        value={form.checkIn}
                        onChange={(e) =>
                          setForm({ ...form, checkIn: e.target.value })
                        }
                      />
                    </label>
                    <label>
                      Check-Out
                      <input
                        type="date"
                        required
                        value={form.checkOut}
                        onChange={(e) =>
                          setForm({ ...form, checkOut: e.target.value })
                        }
                      />
                    </label>
                  </div>
                  <label>
                    Guests
                    <select
                      value={form.guests}
                      onChange={(e) =>
                        setForm({ ...form, guests: e.target.value })
                      }
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </label>
                  <button type="submit" className="btn btn--primary">
                    Confirm Booking
                  </button>
                </form>
              </>
            ) : (
              <div className="booking-success">
                <div className="booking-success__mark">✓</div>
                <h3>Booking Confirmed</h3>
                <p>
                  Thank you, {form.name}. Your reservation for the{" "}
                  {selectedRoom.name} is confirmed. A confirmation has been
                  sent to {form.email}.
                </p>
                <button className="btn btn--ghost" onClick={closeAll}>
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Rooms;
