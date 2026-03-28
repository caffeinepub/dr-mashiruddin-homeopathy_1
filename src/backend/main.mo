import Text "mo:core/Text";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

actor {
  public type Appointment = {
    id : Nat;
    name : Text;
    phone : Text;
    clinic : Text;
    date : Text;
    time : Text;
    message : Text;
    status : Text;
    createdAt : Int;
  };

  public type AppointmentStatus = {
    #pending;
    #approved;
    #rejected;
    // Add other statuses as needed
  };

  public type CreateAppointmentArgs = {
    name : Text;
    phone : Text;
    clinic : Text;
    date : Text;
    time : Text;
    message : Text;
  };

  type AuthCredentials = {
    email : Text;
    password : Text;
  };

  var nextId = 1;
  let appointments = Map.empty<Nat, Appointment>();

  // Hardcoded admin credentials
  let adminEmail = "admin@clinic.com";
  let adminPassword = "admin123";

  // Active session tokens
  var activeToken : ?Text = null;

  // Create Appointment
  public shared ({ caller }) func createAppointment(args : CreateAppointmentArgs) : async Nat {
    let id = nextId;
    nextId += 1;

    let newAppointment : Appointment = {
      id;
      name = args.name;
      phone = args.phone;
      clinic = args.clinic;
      date = args.date;
      time = args.time;
      message = args.message;
      status = "Pending";
      createdAt = Time.now();
    };

    appointments.add(id, newAppointment);

    // Placeholder for future email notification
    // sendEmailNotification(newAppointment);

    id;
  };

  // Admin authentication
  public shared ({ caller }) func adminLogin(input : AuthCredentials) : async ?Text {
    if (Text.equal(input.email, adminEmail) and Text.equal(input.password, adminPassword)) {
      let token = generateSessionToken();
      activeToken := ?token;
      ?token;
    } else {
      null;
    };
  };

  // Validate admin token
  func validateToken(token : Text) : Bool {
    switch (activeToken) {
      case (?storedToken) { storedToken == token };
      case (null) { false };
    };
  };

  // Get all appointments (admin only)
  public shared ({ caller }) func getAllAppointments(token : Text) : async [Appointment] {
    if (not validateToken(token)) {
      Runtime.trap("Unauthorized");
    };
    appointments.values().toArray();
  };

  // Update appointment status (admin only)
  public shared ({ caller }) func updateAppointmentStatus(token : Text, id : Nat, status : Text) : async Appointment {
    if (not validateToken(token)) {
      Runtime.trap("Unauthorized");
    };

    switch (appointments.get(id)) {
      case (null) { Runtime.trap("Appointment not found") };
      case (?appointment) {
        let updatedAppointment : Appointment = {
          id = appointment.id;
          name = appointment.name;
          phone = appointment.phone;
          clinic = appointment.clinic;
          date = appointment.date;
          time = appointment.time;
          message = appointment.message;
          status;
          createdAt = appointment.createdAt;
        };
        appointments.add(id, updatedAppointment);
        updatedAppointment;
      };
    };
  };

  // Generate a simple session token
  func generateSessionToken() : Text {
    let now = Time.now();
    now.toText();
  };

  // Placeholder for future email sending function/*   func sendEmailNotification(appointment : Appointment) : async () {
  //     // TODO: Implement email sending logic
  //   };*/

  // Get appointment by id
  public query ({ caller }) func getAppointmentById(id : Nat) : async Appointment {
    switch (appointments.get(id)) {
      case (null) { Runtime.trap("Appointment not found") };
      case (?appointment) { appointment };
    };
  };

  // Get appointments by status (admin only)
  public shared ({ caller }) func getAppointmentsByStatus(token : Text, status : Text) : async [Appointment] {
    if (not validateToken(token)) {
      Runtime.trap("Unauthorized");
    };
    appointments.values().filter(func(a) { a.status == status }).toArray();
  };

  // Delete appointment (admin only)
  public shared ({ caller }) func deleteAppointment(token : Text, id : Nat) : async () {
    if (not validateToken(token)) {
      Runtime.trap("Unauthorized");
    };
    appointments.remove(id);
  };

  // Logout admin
  public shared ({ caller }) func adminLogout(token : Text) : async () {
    if (not validateToken(token)) {
      Runtime.trap("Unauthorized");
    };
    activeToken := null;
  };
};
