import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import List "mo:core/List";

actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type PortfolioItem = {
    title : Text;
    category : Text;
    description : Text;
  };

  type Service = {
    title : Text;
    description : Text;
    priceRange : Text;
  };

  let contactMessages = List.empty<ContactMessage>();
  let portfolioItems = List.empty<PortfolioItem>();
  let services = List.empty<Service>();

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let newMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(newMessage);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.toArray();
  };

  public shared ({ caller }) func addPortfolioItem(title : Text, category : Text, description : Text) : async () {
    let newItem : PortfolioItem = {
      title;
      category;
      description;
    };
    portfolioItems.add(newItem);
  };

  public query ({ caller }) func getAllPortfolioItems() : async [PortfolioItem] {
    portfolioItems.toArray();
  };

  public query ({ caller }) func getAllPortfolioItemsByCategory(category : Text) : async [PortfolioItem] {
    portfolioItems.toArray().filter(func(item) { item.category == category });
  };

  public shared ({ caller }) func addService(title : Text, description : Text, priceRange : Text) : async () {
    let newService : Service = {
      title;
      description;
      priceRange;
    };
    services.add(newService);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.toArray();
  };

  public query ({ caller }) func getServiceByTitle(title : Text) : async ?Service {
    services.toArray().find(func(service) { service.title == title });
  };
};
