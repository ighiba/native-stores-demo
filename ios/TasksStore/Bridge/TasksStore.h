#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

namespace JS::NativeNativeStoresDemo {
  struct Task;
}

void SaveTask(const JS::NativeNativeStoresDemo::Task &task);

void RemoveTask(NSString * taskId);

NS_ASSUME_NONNULL_END

