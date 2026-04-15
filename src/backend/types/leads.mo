module {
  public type Lead = {
    id : Nat;
    name : Text;
    phone : Text;
    requirement : Text;
    timestamp : Int;
  };

  public type SubmitLeadResult = {
    #ok : Nat;
    #err : Text;
  };
};
