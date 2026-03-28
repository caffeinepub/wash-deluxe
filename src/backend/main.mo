import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";

actor {
  type Inquiry = {
    name : Text;
    city : Text;
    phone : Text;
    message : Text;
  };

  module Inquiry {
    public func compare(a : Inquiry, b : Inquiry) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let inquiries = Map.empty<Text, Inquiry>();

  public shared ({ caller }) func submitInquiry(name : Text, city : Text, phone : Text, message : Text) : async () {
    if (inquiries.containsKey(name)) {
      Runtime.trap("Inquiry by this name already exists");
    };
    let inquiry : Inquiry = {
      name;
      city;
      phone;
      message;
    };
    inquiries.add(name, inquiry);
  };

  public shared ({ caller }) func getInquiry(name : Text) : async Inquiry {
    switch (inquiries.get(name)) {
      case (null) { Runtime.trap("Inquiry does not exist") };
      case (?inquiry) { inquiry };
    };
  };

  public shared ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };
};
