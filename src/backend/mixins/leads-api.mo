import Types "../types/leads";
import LeadsLib "../lib/leads";
import List "mo:core/List";

mixin (leads : List.List<Types.Lead>) {
  /// Submit a lead inquiry; validates inputs and stores for admin review.
  public func submitLead(
    name : Text,
    phone : Text,
    requirement : Text,
  ) : async Types.SubmitLeadResult {
    if (name.size() == 0) {
      return #err("Name is required");
    };
    if (phone.size() == 0) {
      return #err("Phone number is required");
    };
    if (requirement.size() == 0) {
      return #err("Requirement is required");
    };
    let id = LeadsLib.submitLead(leads, name, phone, requirement);
    #ok(id);
  };

  /// Retrieve all submitted leads for admin review.
  public query func getLeads() : async [Types.Lead] {
    LeadsLib.getLeads(leads);
  };
};
