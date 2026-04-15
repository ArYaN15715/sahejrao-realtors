import Types "types/leads";
import List "mo:core/List";
import LeadsApi "mixins/leads-api";

actor {
  let leads = List.empty<Types.Lead>();

  include LeadsApi(leads);
};
