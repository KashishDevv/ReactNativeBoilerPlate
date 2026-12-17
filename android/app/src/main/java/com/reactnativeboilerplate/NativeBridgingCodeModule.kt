package com.reactnativeboilerplate

import android.util.Log
import android.widget.Toast
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.WritableArray
import okhttp3.Call
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import java.io.IOException

class NativeBridgingCodeModule(
  reactContext: ReactApplicationContext,
) : NativeBridgingCodeSpec(reactContext) {

  private val client = OkHttpClient()

  override fun getName(): String = NAME

  override fun passString(str: String, promise: Promise) {
    Log.d(NAME, "passString called with: $str")
    promise.resolve(str)
  }

  override fun bothClassifyAndCallback(img: String, promise: Promise) {
    Log.d(NAME, "bothClassifyAndCallback called with: $img")
    promise.resolve(img)
  }

  override fun makeApiCall(url: String, promise: Promise) {
    val request = Request.Builder().url(url).build()

    client.newCall(request).enqueue(
      object : okhttp3.Callback {
        override fun onFailure(call: Call, e: IOException) {
          promise.reject("Network Error", e.message, e)
        }

        override fun onResponse(call: Call, response: Response) {
          try {
            if (!response.isSuccessful) {
              promise.reject("HTTP Error", response.message, null)
            } else {
              promise.resolve(response.body?.string())
            }
          } catch (e: Exception) {
            promise.reject("Data Error", "Unable to parse response", e)
          }
        }
      },
    )
  }

  override fun showToast(message: String) {
    Toast.makeText(reactApplicationContext, message, Toast.LENGTH_SHORT).show()
  }

  override fun examplePayment(strStart: String, donationId: String, promise: Promise) {
    Log.d(NAME, "examplePayment called with: $strStart, $donationId")
    val result: WritableArray = Arguments.createArray()
    result.pushString(strStart)
    result.pushString(donationId)
    promise.resolve(result)
  }

  override fun callExampleApi(url: String, promise: Promise) {
    val request = Request.Builder().url(url).build()

    client.newCall(request).enqueue(
      object : okhttp3.Callback {
        override fun onFailure(call: Call, e: IOException) {
          val result: WritableArray = Arguments.createArray()
          result.pushString("Error")
          result.pushString(e.message ?: "Unknown error")
          promise.resolve(result)
        }

        override fun onResponse(call: Call, response: Response) {
          try {
            val result: WritableArray = Arguments.createArray()
            if (!response.isSuccessful) {
              result.pushString("Error")
              result.pushString(response.message)
            } else {
              result.pushString("Success")
              result.pushString(response.body?.string() ?: "")
            }
            promise.resolve(result)
          } catch (e: Exception) {
            val result: WritableArray = Arguments.createArray()
            result.pushString("Error")
            result.pushString(e.message ?: "Unable to parse response")
            promise.resolve(result)
          }
        }
      },
    )
  }

  companion object {
    const val NAME = "NativeBridgingCode"
  }
}
