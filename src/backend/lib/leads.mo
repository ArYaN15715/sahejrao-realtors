import Types "../types/leads";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  /// Create and add a new lead, returning the assigned lead ID.
  public func submitLead(
    leads : List.List<Types.Lead>,
    name : Text,
    phone : Text,
    requirement : Text,
  ) : Nat {
    let id = leads.size();
    let lead : Types.Lead = {
      id;
      name;
      phone;
      requirement;
      timestamp = Time.now();
    };
    leads.add(lead);
    id;
  };

  /// Return all stored leads as an immutable array.
  public func getLeads(leads : List.List<Types.Lead>) : [Types.Lead] {
    leads.toArray();
  };
};
