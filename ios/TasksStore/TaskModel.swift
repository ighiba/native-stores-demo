import Foundation

public struct TaskModel: Identifiable {

  /// ID of the task
  public let id: String

  /// Title of the task
  public let title: String

  /// Whether the task is completed
  public let isCompleted: Bool

  /// Timestamp of the task creation
  public let createdAt: Double

  public init(id: String, title: String, isCompleted: Bool, createdAt: Double) {
    self.id = id
    self.title = title
    self.isCompleted = isCompleted
    self.createdAt = createdAt
  }

  public init?(from dictionary: NSDictionary) {
    guard 
      let id = dictionary["id"] as? String,
      let title = dictionary["title"] as? String,
      let isCompleted = dictionary["isCompleted"] as? Bool,
      let createdAt = dictionary["createdAt"] as? Double
    else {
      return nil
    }
    self.init(id: id, title: title, isCompleted: isCompleted, createdAt: createdAt)
  }
  
}
